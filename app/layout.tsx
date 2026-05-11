import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deadline Panic Predictor — Predict Student Submission Risks",
  description: "Predict which students will miss assignment deadlines before it happens. ML-powered risk analysis for educators and academic administrators."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bdc5bd14-5176-4a17-a6c6-945366aabd21"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
