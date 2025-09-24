import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css"; 
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import ReactQueryProvider from "@/hooks/ReactQueryProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Diagram Creator",
  description: "Create beautiful diagrams effortlessly with AI-powered Mermaid and Gemini integration.",
  icons: {
    icon: "/m-icon.svg", // path inside /public
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ReactQueryProvider>
          
          <TooltipProvider>
         
            <Toaster richColors position="top-right" />
           
           
            {children}
          </TooltipProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}

