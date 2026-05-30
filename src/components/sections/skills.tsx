"use client";

import { motion } from "motion/react";
import {
  Code2,
  Server,
  Database,
  Cloud,
  GitBranch,
  Terminal,
} from "lucide-react";
import ScrollReveal from "@/components/motion/scroll-reveal";
import StaggerContainer from "@/components/motion/stagger-container";

const skillCategories = [
  {
    title: "Frontend",
    icon: Code2,
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Redux",
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express", "GraphQL", "REST APIs", "Socket.io", "gRPC"],
  },
  {
    title: "Database",
    icon: Database,
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Prisma",
      "Drizzle",
      "SQLite",
    ],
  },
  {
    title: "DevOps",
    icon: Cloud,
    skills: ["Docker", "AWS", "CI/CD", "Nginx", "Vercel", "Linux"],
  },
  {
    title: "Tools",
    icon: GitBranch,
    skills: ["Git", "GitHub", "VS Code", "Figma", "Postman", "Webpack"],
  },
  {
    title: "Languages",
    icon: Terminal,
    skills: [
      "TypeScript",
      "JavaScript",
      "Python",
      "Go",
      "SQL",
      "HTML/CSS",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Skills & Tools
            </h2>
            <div className="mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary" />
          </div>
        </ScrollReveal>

        <StaggerContainer
          staggerDelay={0.08}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-accent-primary/30 hover:shadow-lg"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-primary/10">
                    <Icon className="h-5 w-5 text-accent-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">{cat.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      className="rounded-md bg-muted px-3 py-1.5 text-sm font-medium text-muted-foreground hover:bg-accent-primary/10 hover:text-accent-primary transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
