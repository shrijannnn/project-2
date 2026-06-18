import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { testimonials } from "../data/testimonials";

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-32 relative bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tighter">
            Proven <span className="text-gradient">Outcomes</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Enterprise leaders trust our infrastructure to deliver measurable performance improvements and secure cognitive scale.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card p-10 rounded-2xl flex flex-col justify-between hover:bg-surfaceHighlight/30 transition-colors duration-500 border-white/[0.04]"
            >
              <div>
                <Quote className="w-8 h-8 text-primary-500/40 mb-8" />
                <p className="text-base text-gray-300 leading-relaxed mb-10 font-medium tracking-wide">
                  "{testimonial.content}"
                </p>
              </div>
              <div className="flex items-center gap-4 pt-6 border-t border-white/[0.05]">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.author} 
                  className="w-10 h-10 rounded-full object-cover border border-white/10"
                />
                <div>
                  <h4 className="text-gray-200 font-semibold text-sm tracking-tight">{testimonial.author}</h4>
                  <p className="text-xs text-gray-500 font-medium">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
