"use client";

import { motion } from "framer-motion";
import Particles from "./Particles";
import CardStack from "./CardStack";

const easeSmooth = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: easeSmooth, delay },
});

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-[120px] pb-[120px]">
      <Particles />
      <div className="relative z-[2] max-w-[920px] mx-auto px-8">
        <motion.p
          {...fadeUp(0.06)}
          className="font-mono text-[13px] text-teal mb-3.5"
        >
          #full-stack-engineer #java-developer #react-developer
        </motion.p>

        <motion.h1
          {...fadeUp(0.18)}
          className="font-display font-semibold text-[34px] md:text-[44px] leading-tight mb-5"
        >
          I believe great products make complex engineering feel invisible and the experience feel effortless.
        </motion.h1>

        <motion.p
          {...fadeUp(0.3)}
          className="text-base text-text-secondary mb-9"
        >
          From scalable backend systems to thoughtful frontend experiences, I work across the stack.
        </motion.p>

        <motion.div {...fadeUp(0.42)} className="flex items-center gap-4 mb-14">
          <a
            href="#work"
            className="inline-block bg-accent hover:bg-accent-hover text-text-primary text-sm font-medium px-6 py-3 rounded-lg transition-all duration-300 hover:-translate-y-0.5"
          >
            view my work
          </a>
          <a
            href="#contact"
            className="text-sm text-text-secondary hover:text-text-primary border-b border-border-strong hover:border-text-primary pb-0.5 transition-colors duration-300"
          >
            get in touch
          </a>
        </motion.div>

        <motion.div {...fadeUp(0.54)}>
          <CardStack />
        </motion.div>
      </div>
    </section>
  );
}
