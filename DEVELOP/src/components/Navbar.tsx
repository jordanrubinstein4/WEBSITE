import { Button } from "./ui/button";
import { Code2, Menu } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0118]/80 backdrop-blur-xl border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 via-fuchsia-600 to-cyan-600 flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.5)] group-hover:shadow-[0_0_30px_rgba(168,85,247,0.7)] transition-all duration-300">
              <Code2 className="w-5 h-5 text-white" />
            </div>
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              J & J Web Devs
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-slate-400 hover:text-purple-400 transition-colors duration-300">
              Services
            </a>
            <a href="#contact" className="text-slate-400 hover:text-purple-400 transition-colors duration-300 px-2">
              Contact
            </a>
            <Button 
              size="sm"
              className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white border-0 shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all duration-300"
              asChild
            >
              <a href="#contact">Get Started</a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button 
              size="sm"
              variant="ghost"
              onClick={() => setIsOpen(!isOpen)}
              className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-purple-500/20">
            <div className="flex flex-col gap-4">
              <a href="#services" className="text-slate-400 hover:text-purple-400 transition-colors duration-300 px-2">
                Services
              </a>
              <a href="#contact" className="text-slate-400 hover:text-purple-400 transition-colors duration-300 px-2">
                Contact
              </a>
              <Button 
                size="sm"
                className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white border-0"
                asChild
              >
                <a href="#contact">Get Started</a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}