"use client";
import React from 'react';
import { motion } from 'framer-motion';

const Marquee = () => {
  const text = "TO MOVE FAST. FROM IDEA TO LAUNCH. CLEAN, SCALABLE DIGITAL PRODUCTS. ";
  // Repeat text enough times so it spans a long width
  const repeatedText = Array(4).fill(text).join(" • ");

  return (
    <div className="bg-black text-[var(--color-bg-main)] py-4 md:py-6 overflow-hidden flex whitespace-nowrap">
      <motion.div
        className="flex font-heading text-2xl md:text-4xl italic font-bold tracking-widest uppercase min-w-fit"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ 
          repeat: Infinity, 
          ease: "linear", 
          duration: 50 // Increased duration to make it slower
        }}
      >
        <span className="pr-4">{repeatedText}</span>
        <span className="pr-4">{repeatedText}</span>
      </motion.div>
    </div>
  );
};

export default Marquee;
