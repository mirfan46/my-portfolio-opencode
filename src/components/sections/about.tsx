"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Code, Briefcase, Star, Award } from "lucide-react";
import ScrollReveal from "@/components/motion/scroll-reveal";

const techStack = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Docker",
  "AWS",
  "GraphQL",
  "Tailwind CSS",
  "Prisma",
  "Redis",
  "Go",
];

const stats = [
  { icon: Briefcase, value: "5+", label: "Years Experience" },
  { icon: Code, value: "50+", label: "Projects Completed" },
  { icon: Star, value: "30+", label: "Happy Clients" },
  { icon: Award, value: "3", label: "Awards Won" },
];

function Counter({
  value,
}: {
  value: string;
}) {
  return <span className="text-3xl font-bold">{value}</span>;
}

export default function About() {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-50px" });

  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              About Me
            </h2>
            <div className="mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary" />
          </div>
        </ScrollReveal>

        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <ScrollReveal>
            <div className="flex justify-center">
              <div className="relative">
                <div className="h-64 w-64 rounded-full gradient-border overflow-hidden sm:h-80 sm:w-80">
                  <div className="flex h-full w-full items-center justify-center bg-muted text-4xl font-bold text-muted-foreground">
                    Photo
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I&apos;m a passionate software engineer with over 5 years of
                experience building modern web applications. I specialize in
                full-stack development with TypeScript, React, and Node.js.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I love turning complex problems into simple, beautiful, and
                intuitive solutions. When I&apos;m not coding, you&apos;ll find
                me exploring new technologies, contributing to open source, or
                writing technical blog posts.
              </p>
            </div>
          </ScrollReveal>
        </div>

        <div
          ref={statsRef}
          className="mt-20 grid grid-cols-2 gap-6 sm:grid-cols-4"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={
                  statsInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 30 }
                }
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center"
              >
                <Icon className="mb-3 h-6 w-6 text-accent-primary" />
                <Counter value={stat.value} />
                <p className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>

        <ScrollReveal>
          <div className="mt-16">
            <h3 className="text-center text-lg font-semibold mb-6">
              Tech Stack
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {techStack.map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground hover:border-accent-primary hover:text-accent-primary transition-colors cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
