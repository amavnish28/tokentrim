import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TokenTrim — LLM Cost Optimizer | Stop Overpaying for AI",
  description:
    "TokenTrim helps engineering teams uncover cheaper LLM models and optimization opportunities across OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, and Groq without sacrificing required quality.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050A14] text-slate-50 selection:bg-teal-400/30 selection:text-teal-100">
        {children}
      </body>
    </html>
  );
}
