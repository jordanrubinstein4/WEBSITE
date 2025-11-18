import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { motion } from "motion/react";

export function CTA() {
  return (
    <section className="py-32 bg-[#0a0118] relative overflow-hidden" id="contact">
      {/* Background ambiance */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[150px]" />
      </div>

      {/* Glowing lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-2 bg-purple-500/10 border border-purple-500/30 text-purple-300 rounded-full mb-6 backdrop-blur-md shadow-[0_0_20px_rgba(168,85,247,0.3)]">
            Get In Touch
          </div>
          <h2 className="text-white mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Let's Create Something Extraordinary
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Ready to elevate your digital presence? Connect with us and let's discuss 
            how we can transform your vision into reality.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-slate-300 mb-2">
                    First Name
                  </label>
                  <Input 
                    id="firstName"
                    placeholder="John"
                    className="bg-purple-950/20 border-purple-500/30 text-white placeholder:text-slate-500 focus:border-purple-400/50 focus:ring-purple-500/20 backdrop-blur-sm"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-slate-300 mb-2">
                    Last Name
                  </label>
                  <Input 
                    id="lastName"
                    placeholder="Doe"
                    className="bg-purple-950/20 border-purple-500/30 text-white placeholder:text-slate-500 focus:border-purple-400/50 focus:ring-purple-500/20 backdrop-blur-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-slate-300 mb-2">
                  Email
                </label>
                <Input 
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  className="bg-purple-950/20 border-purple-500/30 text-white placeholder:text-slate-500 focus:border-purple-400/50 focus:ring-purple-500/20 backdrop-blur-sm"
                />
              </div>

              <div>
                <label htmlFor="business" className="block text-slate-300 mb-2">
                  Business Name
                </label>
                <Input 
                  id="business"
                  placeholder="Your Business"
                  className="bg-purple-950/20 border-purple-500/30 text-white placeholder:text-slate-500 focus:border-purple-400/50 focus:ring-purple-500/20 backdrop-blur-sm"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-slate-300 mb-2">
                  Message
                </label>
                <Textarea 
                  id="message"
                  placeholder="Tell us about your project..."
                  rows={5}
                  className="bg-purple-950/20 border-purple-500/30 text-white placeholder:text-slate-500 focus:border-purple-400/50 focus:ring-purple-500/20 backdrop-blur-sm resize-none"
                />
              </div>

              <Button 
                className="w-full bg-gradient-to-r from-purple-600 via-fuchsia-600 to-cyan-600 hover:from-purple-700 hover:via-fuchsia-700 hover:to-cyan-700 text-white border-0 shadow-[0_0_30px_rgba(168,85,247,0.5)] hover:shadow-[0_0_40px_rgba(168,85,247,0.7)] transition-all duration-300"
                size="lg"
              >
                Send Message
              </Button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <Card className="border-purple-500/20 bg-gradient-to-br from-purple-950/40 to-blue-950/40 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
              <CardHeader>
                <CardTitle className="text-white">Let's Connect</CardTitle>
                <CardDescription className="text-slate-400">
                  Reach out through any channel—we're here to discuss your vision and 
                  answer all your questions.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-fuchsia-600 flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(168,85,247,0.4)] group-hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all duration-300">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white mb-1">Email Us</p>
                    <p className="text-slate-400">jandjwebdevs@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-fuchsia-600 to-pink-600 flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(217,70,239,0.4)] group-hover:shadow-[0_0_30px_rgba(217,70,239,0.6)] transition-all duration-300">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white mb-1">Call Us</p>
                    <p className="text-slate-400">(619) 633-5574</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-600 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(34,211,238,0.4)] group-hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] transition-all duration-300">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white mb-1">Location</p>
                    <p className="text-slate-400">Serving Businesses Nationwide</p>
                  </div>
                </div>

                {/* Decorative neon line */}
                <div className="h-px bg-gradient-to-r from-purple-500/50 via-fuchsia-500/50 to-cyan-500/50 my-6" />

                {/* Response time indicator */}
                <div className="flex items-center gap-3 px-4 py-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
                  <span className="text-slate-300">Typically respond within 2 hours</span>
                </div>
              </CardContent>
            </Card>

            {/* Special offer card */}
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-purple-600/30 to-cyan-600/30 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
              <div className="relative bg-gradient-to-br from-purple-600 via-fuchsia-600 to-cyan-600 rounded-2xl p-8 text-white shadow-[0_0_40px_rgba(168,85,247,0.4)]">
                <h3 className="mb-4">Launch Special</h3>
                <p className="mb-6 text-purple-100">
                  Get 20% off your first project and one month of complimentary maintenance 
                  when you partner with us this month!
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg border border-white/30">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  <span className="text-white">Limited Time Offer</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
