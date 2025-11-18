import { Code2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0a0118] border-t border-purple-500/20 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[200px] bg-purple-600/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 via-fuchsia-600 to-cyan-600 flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.5)] group-hover:shadow-[0_0_30px_rgba(168,85,247,0.7)] transition-all duration-300">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                J & J Web Devs
              </span>
            </div>
            <p className="text-slate-400 max-w-md leading-relaxed mb-6">
              Crafting premium digital experiences for visionary businesses. 
              Your trusted partner in web development excellence.
            </p>
            {/* Social links placeholder */}
            <div className="flex gap-4">
              {['LinkedIn', 'Twitter', 'GitHub'].map((social, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-purple-950/40 border border-purple-500/20 hover:border-purple-400/50 flex items-center justify-center text-slate-400 hover:text-purple-400 transition-all duration-300 backdrop-blur-sm"
                >
                  <span className="sr-only">{social}</span>
                  <div className="w-4 h-4 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-4">Navigation</h3>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-slate-400 hover:text-purple-400 transition-colors duration-300">
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 hover:text-purple-400 transition-colors duration-300">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors duration-300">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors duration-300">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white mb-4">Get In Touch</h3>
            <ul className="space-y-3">
              <li className="text-slate-400 hover:text-purple-400 transition-colors duration-300">
                <a href="mailto:jandjwebdevs@gmail.com">
                  jandjwebdevs@gmail.com
                </a>
              </li>
              <li className="text-slate-400 hover:text-purple-400 transition-colors duration-300">
                <a href="tel:+16196335574">
                  (619) 633-5574
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-purple-500/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400">
              &copy; {new Date().getFullYear()} J & J Web Devs. All rights reserved.
            </p>
            <div className="flex gap-6 text-slate-400">
              <a href="#" className="hover:text-purple-400 transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-purple-400 transition-colors duration-300">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
