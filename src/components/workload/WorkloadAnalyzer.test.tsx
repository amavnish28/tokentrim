import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { WorkloadAnalyzer } from "@/components/workload/WorkloadAnalyzer";
import { getModelsByProvider, PROVIDERS } from "@/data/model-catalog";
import { WORKLOAD_STORAGE_KEY } from "@/lib/storage/workload-storage";
import { createEmptyWorkloadDraft } from "@/types/workload";

describe("WorkloadAnalyzer catalog integration", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("offers all six providers and filters models with display name and tier", async () => {
    const user = userEvent.setup();
    render(<WorkloadAnalyzer />);

    const providerSelect = screen.getByLabelText(/Provider/i);
    const providerOptions = Array.from(
      providerSelect.querySelectorAll("option"),
    ).map((option) => option.value);
    expect(providerOptions).toEqual([...PROVIDERS]);

    const modelSelect = screen.getByLabelText(/^Model/i);
    const initialModelTexts = Array.from(
      modelSelect.querySelectorAll("option"),
    ).map((option) => option.textContent);

    expect(initialModelTexts).toContain("GPT-6.3 Astra (Flagship)");
    expect(initialModelTexts).not.toContain("Claude Sonnet 5.5 (Mid-tier)");

    await user.selectOptions(providerSelect, "Anthropic");

    const anthropicModels = getModelsByProvider("Anthropic");
    const updatedModelOptions = Array.from(
      modelSelect.querySelectorAll("option"),
    ).map((option) => option.value);

    expect(updatedModelOptions).toEqual([
      "",
      ...anthropicModels.map((model) => model.id),
    ]);
    expect(
      screen.getByRole("option", { name: "Claude Sonnet 5.5 (Mid-tier)" }),
    ).toBeInTheDocument();
  });

  it("resets an incompatible selected model when changing provider and persists to localStorage", async () => {
    const user = userEvent.setup();
    render(<WorkloadAnalyzer />);

    const providerSelect = screen.getByLabelText(/Provider/i);
    const modelSelect = screen.getByLabelText(/^Model/i) as HTMLSelectElement;

    await user.selectOptions(modelSelect, "gpt-6.3-astra");
    expect(modelSelect.value).toBe("gpt-6.3-astra");

    await user.selectOptions(providerSelect, "Google Gemini");
    expect(modelSelect.value).toBe("");

    const stored = JSON.parse(
      window.localStorage.getItem(WORKLOAD_STORAGE_KEY) ?? "[]",
    ) as Array<{ provider: string; model: string }>;
    expect(stored[0]).toMatchObject({
      provider: "Google Gemini",
      model: "",
    });
  });

  it("retains compatibility with legacy workload data saved in localStorage", () => {
    const legacyDraft = createEmptyWorkloadDraft("legacy-1");
    legacyDraft.provider = "OpenAI";
    legacyDraft.model = "gpt-4o";
    legacyDraft.requestsPerMonth = "50000";
    legacyDraft.avgInputTokens = "1000";
    legacyDraft.avgOutputTokens = "250";

    window.localStorage.setItem(
      WORKLOAD_STORAGE_KEY,
      JSON.stringify([legacyDraft]),
    );

    render(<WorkloadAnalyzer />);

    const modelSelect = screen.getByLabelText(/^Model/i) as HTMLSelectElement;
    expect(modelSelect.value).toBe("gpt-4o");
    expect(
      screen.getByRole("option", { name: "gpt-4o (Saved / Uncataloged)" }),
    ).toBeInTheDocument();
  });
});
