"use client";

import { motion } from "framer-motion";

interface RevealSectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

const easeSmooth = [0.22, 1, 0.36, 1] as const;

export default function RevealSection({ id, className, children }: RevealSectionProps) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: easeSmooth }}
    >
      {children}
    </motion.section>
  );
}
