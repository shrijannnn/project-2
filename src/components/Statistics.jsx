import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { statistics } from "../data/statistics";

const Counter = ({ value }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  // Extract number and suffix (e.g. "500+" -> 500, "+")
  const numMatch = value.match(/(\d+)/);
  const target = numMatch ? parseInt(numMatch[0], 10) : 0;
  // If no number, just render the text. Else get the suffix.
  const prefix = numMatch ? value.substring(0, numMatch.index) : '';
  const suffix = numMatch ? value.substring(numMatch.index + numMatch[0].length) : value;

  useEffect(() => {
    if (isInView && target > 0) {
      let start = 0;
      const duration = 1500; // 1.5 seconds
      const steps = 60;
      const stepTime = Math.abs(Math.floor(duration / steps));
      
      const timer = setInterval(() => {
        start += Math.max(Math.floor(target / steps), 1);
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, stepTime);
      
      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  if (!numMatch) return <span ref={ref}>{value}</span>;

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  );
};

const Statistics = () => {
  return (
    <section className="py-24 border-y border-white/[0.05] relative bg-surface z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16">
          {statistics.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-center relative md:border-r border-white/[0.05] last:border-0 md:[&:nth-child(2)]:border-r md:[&:nth-child(4)]:border-r-0 [&:nth-child(even)]:border-r-0"
            >
              <h3 className="text-5xl md:text-6xl font-bold tracking-tighter text-white mb-3">
                <Counter value={stat.value} />
              </h3>
              <p className="text-sm md:text-sm text-gray-400 font-medium tracking-wide">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
