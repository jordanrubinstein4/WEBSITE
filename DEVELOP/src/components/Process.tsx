import { MessageSquare, Pencil, Code, Rocket } from "lucide-react";
import { motion } from "motion/react";

const steps = [
  {
    icon: MessageSquare,
    title: "Strategic Discovery",
    description: "Deep-dive consultation to understand your vision, audience, and business objectives.",
    number: "01"
  },
  {
    icon: Pencil,
    title: "Design Architecture",
    description: "Crafting elegant user experiences with meticulous attention to every detail.",
    number: "02"
  },
  {
    icon: Code,
    title: "Engineering Excellence",
    description: "Building robust, scalable solutions with cutting-edge technologies.",
    number: "03"
  },
  {
    icon: Rocket,
    title: "Launch & Optimization",
    description: "Seamless deployment with ongoing performance monitoring and enhancements.",
    number: "04"
  }
];

export function Process() {
  return (
    <section className="py-32 bg-gradient-to-b from-[#0a0118] via-[#0d0221] to-[#0a0118] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px]" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      {/* Glowing lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-block px-6 py-2 bg-purple-500/10 border border-purple-500/30 text-purple-300 rounded-full mb-6 backdrop-blur-md shadow-[0_0_20px_rgba(168,85,247,0.3)]">
            Our Methodology
          </div>
          <h2 className="text-white mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              Precision-Engineered Process
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            A refined workflow that balances agility with excellence, delivering exceptional 
            results on time and beyond expectations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="relative group"
              >
                {/* Card glow */}
                <div className="absolute -inset-4 bg-gradient-to-br from-purple-600/20 to-cyan-600/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative bg-gradient-to-br from-purple-950/40 to-blue-950/40 backdrop-blur-xl border border-purple-500/20 group-hover:border-purple-400/50 rounded-2xl p-8 transition-all duration-300 h-full shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
                  {/* Number badge */}
                  <div className="absolute -top-4 -left-4 w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600 via-fuchsia-600 to-cyan-600 flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.6)] border border-purple-400/30">
                    <span className="text-white">{step.number}</span>
                  </div>
                  
                  {/* Icon */}
                  <div className="mt-8 mb-6 w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center border border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                    <Icon className="w-6 h-6 text-purple-400" />
                  </div>
                  
                  <h3 className="text-white mb-3">{step.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{step.description}</p>
                  
                  {/* Bottom neon line */}
                  <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-purple-500/50 to-transparent z-20" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
