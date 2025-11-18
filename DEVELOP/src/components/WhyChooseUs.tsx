import { Check } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";

const benefits = [
  "Personalized white-glove service",
  "Enterprise-grade solutions for growing businesses",
  "Direct access to senior developers",
  "Mobile-first, performance-optimized approach",
  "Advanced SEO and analytics integration",
  "Comprehensive training and documentation"
];

export function WhyChooseUs() {
  return (
    <section className="py-32 bg-[#0a0118] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-6 py-2 bg-fuchsia-500/10 border border-fuchsia-500/30 text-fuchsia-300 rounded-full mb-6 backdrop-blur-md shadow-[0_0_20px_rgba(217,70,239,0.3)]">
              The J & J Advantage
            </div>
            <h2 className="text-white mb-6">
              <span className="bg-gradient-to-r from-fuchsia-400 to-purple-400 bg-clip-text text-transparent">
                Partnership That Drives Growth
              </span>
            </h2>
            <p className="text-slate-400 mb-10 leading-relaxed">
              As an agile boutique agency, we deliver the attention and expertise typically reserved 
              for Fortune 500 budgets. We're not just building websites—we're engineering digital 
              ecosystems that scale with your ambitions.
            </p>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center mt-1 shadow-[0_0_15px_rgba(168,85,247,0.5)] group-hover:shadow-[0_0_25px_rgba(168,85,247,0.7)] transition-all duration-300">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-slate-300 group-hover:text-white transition-colors duration-300">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Outer glow */}
            <div className="absolute -inset-8 bg-gradient-to-r from-purple-600/20 via-fuchsia-600/20 to-cyan-600/20 rounded-3xl blur-3xl" />
            
            {/* Image container with glassmorphism border */}
            <div className="relative rounded-2xl overflow-hidden border border-purple-500/30 shadow-[0_0_50px_rgba(168,85,247,0.3)]">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1603985585179-3d71c35a537c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjM0MTMzNjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Premium workspace"
                className="w-full h-full object-cover"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/40 via-transparent to-cyan-900/40" />
              
              {/* Neon border effect */}
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
              <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
