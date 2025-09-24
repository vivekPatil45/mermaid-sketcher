"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { saveAs } from "file-saver";
import Header from "@/components/Header";
import Editor from "@/components/Editor";
import AIPrompt from "@/components/AIPrompt";
import Preview from "@/components/Preview";
import { Separator } from "@radix-ui/react-separator";


const DEFAULT_DIAGRAM = `graph TD
    A[Start] --> B{Decision}
    B -->|Yes| C[Action]
    B -->|No| D[Alternative Action]
    C --> E[Result]
    D --> E`;

export default function Home() {
  const [code, setCode] = useState<string>(DEFAULT_DIAGRAM);
  const [prompt, setPrompt] = useState<string>("");
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  
  // Initialize theme on mount
  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setIsDarkMode(isDark);
  }, []);
    const toggleTheme = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);

    if (newDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    // Force re-render of Mermaid diagram
    const currentCode = code;
    setCode("");
    setTimeout(() => setCode(currentCode), 10);
  };
   const handleExport = () => {
    try {
      const svgElement = document.querySelector(".diagram-container svg");
      if (!svgElement) {
        toast.error("No diagram to export"); // ❌ failed
        return;
      }

      // Get SVG content
      const svgData = new XMLSerializer().serializeToString(svgElement);
      const svgBlob = new Blob([svgData], {
        type: "image/svg+xml;charset=utf-8",
      });

      // Generate filename
      let filename = "mermaid-diagram.svg";
      const firstLine = code.split("\n")[0];
      if (firstLine) {
        const cleanName = firstLine
          .replace(/[^\w\s]/gi, "")
          .trim()
          .replace(/\s+/g, "-")
          .toLowerCase();
        if (cleanName) {
          filename = `${cleanName}.svg`;
        }
      }

      saveAs(svgBlob, filename);

      toast.success(`Exported as ${filename}`); // ✅ success
    } catch (error) {
      console.error("Export error:", error);
      toast.error("Failed to export diagram"); // ❌ error
    }
  };

  const handleDiagramGenerated = (generatedCode: string) => {
    setCode(generatedCode);
    toast.success("Diagram generated successfully 🎉");
  };


  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white to-slate-100 dark:from-slate-900 dark:to-slate-800 animate-fade-in">
      <Header
        onExport={handleExport}
        toggleTheme={toggleTheme}
        isDarkMode={isDarkMode}
      />

      <main className="flex-1 container py-6 flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
          <div className="glass-panel p-4 flex flex-col animate-slide-in">
            <Editor
              value={code} 
              onChange={setCode} 
              className="flex-1"
              promptValue={prompt}
              onPromptChange={setPrompt}
            />
            <Separator className="my-4" />
            <AIPrompt
              prompt={prompt} 
              onDiagramGenerated={handleDiagramGenerated} 
            />
          </div>
          
          <div className="glass-panel p-4 flex flex-col animate-slide-in" style={{ animationDelay: '100ms' }}>
            <Preview code={code} className="flex-1" />
          </div>
        </div>
        
        <div
          className="glass-panel p-4 text-center text-sm text-slate-500 dark:text-slate-400 animate-slide-in"
          style={{ animationDelay: "200ms" }}
        >
          <p>
            Create beautiful diagrams with Mermaid syntax and AI assistance.
            Made with precision and care. <br />
            <span className="font-semibold">© 2025 Vivek Patil ❤️</span>
          </p>
        </div>
      </main>
      
      
    </div>
  );
}


// AIzaSyAdQGn2LRrxgK8EaHwDwcwCH5IN7Etzd2c