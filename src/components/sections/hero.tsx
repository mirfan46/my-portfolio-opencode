"use client";

import { motion } from "motion/react";
import { ArrowDown, Mail } from "lucide-react";
import FadeIn from "@/components/motion/fade-in";

const particlePositions = [
  { x: 10, y: 20 }, { x: 85, y: 15 }, { x: 45, y: 70 }, { x: 70, y: 80 },
  { x: 25, y: 45 }, { x: 90, y: 55 }, { x: 55, y: 10 }, { x: 15, y: 75 },
  { x: 75, y: 35 }, { x: 35, y: 88 }, { x: 60, y: 50 }, { x: 5, y: 60 },
  { x: 80, y: 5 }, { x: 40, y: 30 }, { x: 95, y: 40 }, { x: 20, y: 90 },
  { x: 50, y: 25 }, { x: 30, y: 55 }, { x: 65, y: 65 }, { x: 88, y: 85 },
];

const floatingParticles = particlePositions.map((pos, i) => ({
  id: i,
  x: pos.x,
  y: pos.y,
  size: (i % 5) + 2,
  duration: (i % 6) + 4,
  delay: (i % 4),
}));

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 via-accent-secondary/5 to-accent-glow/10 animate-gradient" />

      {floatingParticles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-accent-primary/20 dark:bg-accent-glow/20"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <FadeIn direction="up" delay={0.1}>
          <motion.p
            className="mb-4 text-sm font-medium tracking-widest uppercase text-accent-primary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Software Engineer
          </motion.p>
        </FadeIn>

        <FadeIn direction="up" delay={0.3}>
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-accent-primary via-accent-glow to-accent-secondary bg-clip-text text-transparent">
              Building digital
              <br />
              experiences
            </span>
          </h1>
        </FadeIn>

        <FadeIn direction="up" delay={0.5}>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Full-stack software engineer passionate about crafting performant,
            accessible, and beautiful web applications.
          </p>
        </FadeIn>

        <FadeIn direction="up" delay={0.7}>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-accent-primary text-primary-foreground hover:bg-accent-primary/90 shadow-lg shadow-accent-primary/25 hover:shadow-accent-primary/40 transition-all h-9 px-5 text-sm font-medium gap-1.5"
            >
              View Projects
              <ArrowDown className="ml-2 h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-accent-primary/30 hover:bg-accent-primary/10 h-9 px-5 text-sm font-medium gap-1.5"
            >
              <Mail className="mr-2 h-4 w-4" />
              Contact Me
            </a>
          </div>
        </FadeIn>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="h-5 w-5 text-muted-foreground" />
      </motion.div>
    </section>
  );
}
