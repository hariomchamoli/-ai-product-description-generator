import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI DescGen — AI-Powered Product Description Generator for Food Businesses",
  description:
    "Generate professional, SEO-friendly e-commerce product descriptions for food products using Google Gemini AI. Premium, Traditional & Health-focused tones in seconds.",
  keywords: [
    "AI product description generator",
    "e-commerce copywriting",
    "food product descriptions",
    "Gemini AI",
    "SEO copywriting",
    "Indian food business",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <body className="antialiased">
        <ThemeProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: "rgba(15, 15, 30, 0.95)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#e2e8f0",
                borderRadius: "12px",
                fontSize: "14px",
                fontWeight: "500",
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
              },
              success: {
                iconTheme: {
                  primary: "#818cf8",
                  secondary: "white",
                },
              },
              error: {
                iconTheme: {
                  primary: "#f87171",
                  secondary: "white",
                },
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
