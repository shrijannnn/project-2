import React from 'react';
import { motion } from 'framer-motion';
import { industries } from "../data/industries";

const Industries = () => {
  return (
    <section id="industries" className="py-32 relative bg-surface">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] opacity-30 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full md:w-1/3"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tighter">
              Industries We <br className="hidden md:block"/>
              <span className="text-gradient">Transform</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Purpose-built cognitive solutions designed for the unique compliance and scale of specific sectors.
            </p>
            <button className="px-6 py-3 rounded-xl border border-white/[0.1] bg-white/[0.02] text-white font-medium hover:bg-white/[0.05] transition-all backdrop-blur-md">
              Explore Sectors
            </button>
          </motion.div>

          <div className="w-full md:w-2/3 grid grid-cols-2 gap-4 md:gap-6">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <motion.div
                  key={industry.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-card p-10 rounded-2xl flex flex-col items-center justify-center text-center group cursor-pointer border-white/[0.03]"
                >
                  <div className="p-4 rounded-full bg-background mb-5 border border-white/[0.05] group-hover:border-primary-500/30 transition-all duration-300">
                    <Icon className="w-8 h-8 text-gray-500 group-hover:text-primary-400 transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-300 group-hover:text-white transition-colors tracking-tight">
                    {industry.title}
                  </h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Industries;
