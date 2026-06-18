import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, ArrowRight } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-32 relative bg-surface border-t border-white/[0.03]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter">
              Initialize <span className="text-gradient">Sequence</span>
            </h2>
            <p className="text-gray-400 text-lg mb-12 leading-relaxed max-w-md">
              Secure a consultation with our architecture team to scope your enterprise deployment.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-5 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-background border border-white/[0.05] flex items-center justify-center text-gray-400 group-hover:text-primary-400 group-hover:border-primary-500/30 transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-gray-200 font-semibold tracking-tight">Direct Access</h4>
                  <p className="text-gray-500 text-sm mt-1">hello@nexusai.com</p>
                </div>
              </div>
              <div className="flex items-start gap-5 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-background border border-white/[0.05] flex items-center justify-center text-gray-400 group-hover:text-primary-400 group-hover:border-primary-500/30 transition-all duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-gray-200 font-semibold tracking-tight">Global Support</h4>
                  <p className="text-gray-500 text-sm mt-1">+1 (800) 555-0199</p>
                </div>
              </div>
              <div className="flex items-start gap-5 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-background border border-white/[0.05] flex items-center justify-center text-gray-400 group-hover:text-primary-400 group-hover:border-primary-500/30 transition-all duration-300">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-gray-200 font-semibold tracking-tight">Headquarters</h4>
                  <p className="text-gray-500 text-sm mt-1">100 Innovation Way<br/>San Francisco, CA 94105</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="premium-border rounded-2xl"
          >
            <div className="bg-background/80 backdrop-blur-2xl p-10 rounded-2xl h-full border border-white/[0.05]">
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">First Name</label>
                    <input type="text" className="w-full bg-surface border border-white/[0.05] rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary-500/50 focus:border-primary-500/50 transition-all" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Last Name</label>
                    <input type="text" className="w-full bg-surface border border-white/[0.05] rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary-500/50 focus:border-primary-500/50 transition-all" placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Work Email</label>
                  <input type="email" className="w-full bg-surface border border-white/[0.05] rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary-500/50 focus:border-primary-500/50 transition-all" placeholder="john@company.com" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Project Scope</label>
                  <textarea rows="4" className="w-full bg-surface border border-white/[0.05] rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary-500/50 focus:border-primary-500/50 transition-all resize-none" placeholder="Describe your infrastructure requirements..."></textarea>
                </div>
                <button type="button" className="w-full py-4 rounded-lg bg-white text-black font-semibold hover:bg-gray-100 transition-all flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                  Submit Request <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
