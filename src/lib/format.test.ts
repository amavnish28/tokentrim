import { describe, expect, it } from "vitest";
import { formatUsd } from "@/lib/format";

describe("formatUsd", () => {
  it("formats zero and negative zero as $0.00", () => {
    expect(formatUsd(0)).toBe("$0.00");
    expect(formatUsd(-0)).toBe("$0.00");
  });

  it("formats positive and negative amounts with thousands separators", () => {
    expect(formatUsd(12.5)).toBe("$12.50");
    expect(formatUsd(1234.56)).toBe("$1,234.56");
    expect(formatUsd(-42.1)).toBe("-$42.10");
  });

  it("supports custom fraction digit options for sub-cent LLM costs", () => {
    expect(formatUsd(0.00045, { maximumFractionDigits: 5 })).toBe("$0.00045");
    expect(formatUsd(10, { maximumFractionDigits: 0 })).toBe("$10");
  });

  it("falls back to $0.00 for non-finite values", () => {
    expect(formatUsd(Number.NaN)).toBe("$0.00");
    expect(formatUsd(Number.POSITIVE_INFINITY)).toBe("$0.00");
  });

  it("loads jsdom and jest-dom matchers in the test environment", () => {
    const element = document.createElement("span");
    element.textContent = formatUsd(9.99);
    document.body.appendChild(element);

    expect(element).toBeInTheDocument();
    expect(element).toHaveTextContent("$9.99");
  });
});
