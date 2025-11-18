import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ExternalLink } from "lucide-react";
import { motion } from "motion/react";

const projects = [
  {
    title: "Luxury Retail Platform",
    category: "E-Commerce",
    image: "https://images.unsplash.com/photo-1597534458220-9fb4969f2df5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwd2Vic2l0ZSUyMGRlc2lnbnxlbnwxfHx8fDE3NjMzNjI1MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    gradient: "from-purple-500/80 to-fuchsia-500/80"
  },
  {
    title: "Wellness Brand",
    category: "Corporate Website",
    image: "https://images.unsplash.com/photo-1641998148499-cb6b55a3c0d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsdXh1cnklMjBvZmZpY2V8ZW58MXx8fHwxNzYzNDMxNTIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    gradient: "from-violet-500/80 to-purple-500/80"
  },
  {
    title: "Tech Startup Hub",
    category: "Web Application",
    image: "https://images.unsplash.com/photo-1531539427495-97c44a449837?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwc3RhcnR1cCUyMHRlYW18ZW58MXx8fHwxNzYzNDMxNTIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    gradient: "from-fuchsia-500/80 to-pink-500/80"
  },
  {
    title: "Search Engine Optimization",
    category: "SEO Services",
    image: "https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzYzMzY4NDczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    gradient: "from-cyan-500/80 to-blue-500/80"
  }
];

export function Portfolio() {
  return (
    <section className="py-32 bg-gradient-to-b from-[#0a0118] via-[#0d0221] to-[#0a0118] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[150px]" />
      </div>

      {/* Glowing lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-block px-6 py-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 rounded-full mb-6 backdrop-blur-md shadow-[0_0_20px_rgba(34,211,238,0.3)]">
            Featured Work
          </div>
          <h2 className="text-white mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Portfolio Showcase
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Explore our latest creations—each one a testament to innovation, craftsmanship, 
            and our commitment to digital excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative overflow-hidden rounded-2xl aspect-video cursor-pointer"
            >
              <a href="#contact" className="block h-full">
                {/* Image container with glassmorphism overlay */}
                <div className="relative h-full overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-40 group-hover:opacity-60 transition-opacity duration-300`} />
                  
                  {/* Glassmorphism content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-100 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="transform translate-y-0 group-hover:translate-y-0 transition-transform duration-300">
                      <div className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white/90 mb-3">
                        {project.category}
                      </div>
                      <h3 className="text-white mb-2">{project.title}</h3>
                      <div className="flex items-center gap-2 text-purple-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span>Get Started</span>
                        <ExternalLink className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Neon border glow on hover */}
                  <div className="absolute inset-0 border-2 border-purple-500/0 group-hover:border-purple-500/50 rounded-2xl transition-all duration-300 shadow-[0_0_0_rgba(168,85,247,0)] group-hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]" />
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}