import React from "react";
import { Button } from "@/components/ui/button";
import { Download, Moon, Sun, Github, Linkedin } from "lucide-react";

interface HeaderProps {
  onExport: () => void;
  toggleTheme: () => void;
  isDarkMode: boolean;
}

const Header: React.FC<HeaderProps> = ({ onExport, toggleTheme, isDarkMode }) => {
  return (
    <header className="w-full py-4 px-6 border-b border-slate-200/80 dark:border-slate-800/80 backdrop-blur-lg bg-white/40 dark:bg-black/30 shadow-sm animate-fade-in">
      <div className="container max-w-full flex items-center justify-between">
        
        {/* Logo & Title */}
        <div className="flex items-center space-x-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-primary to-blue-500 text-white flex items-center justify-center font-bold shadow-md">
            M
          </div>
          <h1 className="text-lg md:text-xl font-semibold tracking-tight">
            AI Diagram Creator
          </h1>
          <div className="flex items-center gap-2 ml-2">

            <span className="text-[11px] px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
              Gemini API
            </span>
          </div>
        </div>

        {/* Controls + Socials */}
        <div className="flex items-center space-x-3">
          {/* Theme Toggle */}
          <Button
            variant="outline"
            size="icon"
            className="glass-button rounded-full"
            onClick={toggleTheme}
          >
            {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
          </Button>

          {/* Export Button */}
          <Button
            variant="outline"
            size="sm"
            className="glass-button flex items-center"
            onClick={onExport}
          >
            <Download size={16} className="mr-1.5" />
            Export
          </Button>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/vivekPatil45"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <Github size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/vivek-patil-76a563260/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <Linkedin size={16} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
