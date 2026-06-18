import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { faqs } from "../data/faq";
import { cn } from '../utils/cn';

const FAQ = () => {
  const [openId, setOpenId] = useState(null);

  const toggleOpen = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-32 relative bg-surface border-y border-white/[0.03]">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tighter">
            System <span className="text-gradient">Inquiries</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Detailed information regarding implementation, security, and architecture.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-background/50 border border-white/[0.05] rounded-xl overflow-hidden hover:border-white/[0.1] transition-colors duration-300"
            >
              <button
                onClick={() => toggleOpen(faq.id)}
                className="w-full px-8 py-6 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="text-base font-semibold text-gray-200 tracking-tight">{faq.question}</span>
                <ChevronDown className={cn(
                  "w-5 h-5 text-gray-500 transition-transform duration-300 flex-shrink-0",
                  openId === faq.id ? "transform rotate-180 text-white" : ""
                )} />
              </button>
              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="px-8 pb-6 text-gray-400 text-sm leading-relaxed border-t border-white/[0.02] pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
