import { Code2, Wrench, Rocket, Shield, Zap, Palette } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { motion } from "motion/react";

const services = [
  {
    icon: Code2,
    title: "Custom Development",
    description: "Bespoke web applications architected with cutting-edge technologies and pixel-perfect design.",
    gradient: "from-purple-500 via-fuchsia-500 to-purple-600"
  },
  {
    icon: Rocket,
    title: "Rapid Deployment",
    description: "Accelerated launch timelines without compromising quality or performance standards.",
    gradient: "from-cyan-500 via-blue-500 to-cyan-600"
  },
  {
    icon: Wrench,
    title: "Premium Maintenance",
    description: "White-glove service with proactive monitoring, updates, and technical excellence.",
    gradient: "from-fuchsia-500 via-pink-500 to-fuchsia-600"
  },
  {
    icon: Palette,
    title: "Brand Experience",
    description: "Sophisticated visual identities that resonate with discerning audiences.",
    gradient: "from-violet-500 via-purple-500 to-violet-600"
  },
  {
    icon: Zap,
    title: "Performance Engineering",
    description: "Optimized architectures delivering millisecond response times and seamless interactions.",
    gradient: "from-blue-500 via-cyan-500 to-blue-600"
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade encryption, secure hosting, and comprehensive protection protocols.",
    gradient: "from-indigo-500 via-purple-500 to-indigo-600"
  }
];

export function Services() {
  return (
    <section className="py-32 bg-[#0a0118] relative overflow-hidden" id="services">
      {/* Background ambiance */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px]" />
      </div>
      
      {/* Glowing line accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-block px-6 py-2 bg-purple-500/10 border border-purple-500/30 text-purple-300 rounded-full mb-6 backdrop-blur-md shadow-[0_0_20px_rgba(168,85,247,0.3)]">
            Premium Services
          </div>
          <h2 className="text-white mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Comprehensive Digital Solutions
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Every project receives our signature blend of technical mastery, creative excellence, 
            and unwavering commitment to your success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="relative group h-full bg-gradient-to-br from-purple-950/40 to-blue-950/40 border-purple-500/20 hover:border-purple-400/50 backdrop-blur-xl transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.3)] overflow-hidden">
                  {/* Card glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Neon edge glow */}
                  <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <CardHeader className="relative z-10">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(168,85,247,0.4)] group-hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] transition-all duration-300`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <CardTitle className="text-white">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <CardDescription className="text-slate-400 leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
