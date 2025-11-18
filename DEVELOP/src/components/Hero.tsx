import { Button } from "./ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0118]">
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px]"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <motion.div 
          className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-cyan-500/15 rounded-full blur-[100px]"
          animate={{
            x: [0, 50, 0],
            y: [0, -50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Floating 3D shapes */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-20 h-20 border border-purple-500/30 rounded-lg"
          style={{ transform: "rotateX(45deg) rotateY(45deg)" }}
          animate={{
            y: [0, -20, 0],
            rotateZ: [0, 180, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent rounded-lg backdrop-blur-sm" />
        </motion.div>
        
        <motion.div
          className="absolute top-1/2 right-1/4 w-16 h-16 border border-cyan-500/30 rounded-lg"
          style={{ transform: "rotateX(60deg) rotateY(30deg)" }}
          animate={{
            y: [0, 20, 0],
            rotateZ: [360, 180, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-lg backdrop-blur-sm" />
        </motion.div>

        <motion.div
          className="absolute bottom-1/4 left-1/3 w-12 h-12 border border-purple-400/30 rounded-full"
          animate={{
            y: [0, -30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-transparent rounded-full backdrop-blur-sm" />
        </motion.div>
      </div>

      {/* Grid pattern with neon glow */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      {/* Glowing horizontal lines */}
      <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full mb-8 backdrop-blur-md shadow-[0_0_20px_rgba(168,85,247,0.3)]">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-purple-300">Next-Generation Web Solutions</span>
          </div>

          <h1 className="text-white mb-6 max-w-5xl mx-auto leading-tight">
            <span className="block bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent animate-pulse" style={{ animationDuration: '3s' }}>
              Elevate Your Digital Presence
            </span>
            <span className="block mt-4">
              Premium Web Development for <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent">Visionary Businesses</span>
                <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-cyan-500 blur-sm" />
              </span>
            </span>
          </h1>

          <p className="text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            J & J Web Devs crafts cutting-edge digital experiences that merge innovation with elegance. 
            We transform your vision into stunning web solutions that captivate and convert.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20">
            <Button 
              size="lg" 
              className="relative group bg-gradient-to-r from-purple-600 via-fuchsia-600 to-cyan-600 hover:from-purple-700 hover:via-fuchsia-700 hover:to-cyan-700 text-white px-10 border-0 shadow-[0_0_30px_rgba(168,85,247,0.5)] hover:shadow-[0_0_40px_rgba(168,85,247,0.7)] transition-all duration-300"
              asChild
            >
              <a href="#contact">
                <span className="relative z-10 flex items-center">
                  Start Your Project
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-cyan-400 opacity-0 group-hover:opacity-20 blur-xl transition-opacity" />
              </a>
            </Button>
          </div>

          {/* Premium stats with glassmorphism */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { label: "Lightning Fast", desc: "Performance optimized delivery", glow: "purple" },
              { label: "24/7 Support", desc: "Always here when you need us", glow: "fuchsia", phone: "(619) 633-5574" },
              { label: "100% Satisfaction", desc: "Your success is our mission", glow: "cyan" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * (i + 1), duration: 0.6 }}
                className="relative group"
              >
                <div className={`absolute inset-0 bg-gradient-to-br from-${stat.glow}-500/20 to-transparent rounded-xl blur-xl group-hover:blur-2xl transition-all duration-300`} />
                <div className="relative bg-gradient-to-br from-purple-950/40 to-blue-950/40 backdrop-blur-xl border border-purple-500/20 rounded-xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)] group-hover:border-purple-400/40 transition-all duration-300">
                  <div className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                    {stat.label}
                  </div>
                  <p className="text-slate-400">{stat.desc}</p>
                  
                  {/* Phone number popup for 24/7 Support */}
                  {stat.phone && (
                    <div className="absolute -top-16 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                      <div className="bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white px-4 py-2 rounded-lg shadow-[0_0_30px_rgba(168,85,247,0.6)] whitespace-nowrap">
                        <a href={`tel:${stat.phone.replace(/[^0-9]/g, '')}`} className="pointer-events-auto hover:text-purple-200">
                          {stat.phone}
                        </a>
                        {/* Arrow pointing down */}
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-fuchsia-600" />
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}