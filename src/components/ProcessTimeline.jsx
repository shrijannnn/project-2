import React from 'react';
import { motion } from 'framer-motion';
import { processTimeline } from "../data/processTimeline";

const ProcessTimeline = () => {
  return (
    <section id="process" className="py-32 relative bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tighter">
            Deployment <span className="text-gradient">Methodology</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            A deterministic framework to take your enterprise from abstract concepts to production-grade AI infrastructure.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {processTimeline.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-8 md:pl-0 mb-16 last:mb-0"
            >
              <div className="md:grid md:grid-cols-[1fr_auto_1fr] items-center gap-12">
                <div className="hidden md:flex justify-end pr-8">
                  <span className="text-[5rem] leading-none font-bold text-white/[0.03] tracking-tighter">{item.step}</span>
                </div>
                
                <div className="absolute left-0 top-0 bottom-0 md:relative flex justify-center">
                  <div className="w-px h-full bg-gradient-to-b from-white/10 via-white/5 to-transparent absolute top-0 md:left-1/2 -translate-x-1/2"></div>
                  <div className="w-4 h-4 rounded-full bg-primary-500 absolute top-8 md:top-1/2 md:-translate-y-1/2 md:left-1/2 -translate-x-1/2 shadow-[0_0_20px_rgba(71,131,255,0.8)] z-10 ring-4 ring-background"></div>
                </div>

                <div className="glass-card p-8 rounded-2xl relative border-white/[0.05] hover:border-white/[0.1]">
                  <span className="inline-block md:hidden text-2xl font-bold text-white/10 mb-3 tracking-tighter">{item.step}</span>
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
