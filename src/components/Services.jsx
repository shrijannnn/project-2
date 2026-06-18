import React from 'react';
import { motion } from 'framer-motion';
import { services } from "../data/services";

const Services = () => {
  return (
    <section id="services" className="py-32 relative bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-20 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter">
              Engineered for <br className="hidden md:block" />
              <span className="text-gradient-primary">Performance</span>
            </h2>
            <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
              Our models operate at the intersection of scale and precision, delivering enterprise-grade intelligence with zero compromise.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card p-8 rounded-2xl group cursor-pointer relative overflow-hidden"
              >
                {/* Hover gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.08] text-gray-300 flex items-center justify-center mb-6 group-hover:text-primary-400 group-hover:bg-primary-500/10 group-hover:border-primary-500/20 transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-300 transition-colors tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
