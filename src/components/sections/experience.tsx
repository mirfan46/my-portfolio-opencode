"use client";

import { motion } from "motion/react";
import { Briefcase } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import ScrollReveal from "@/components/motion/scroll-reveal";
import type { Experience } from "../../../.velite";

interface ExperienceProps {
  experiences: Experience[];
}

export default function Experience({ experiences }: ExperienceProps) {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Experience
            </h2>
            <div className="mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary" />
          </div>
        </ScrollReveal>

        <div className="relative">
          <div className="absolute left-8 top-0 h-full w-px bg-gradient-to-b from-accent-primary via-accent-secondary to-transparent hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="relative pl-0 md:pl-20"
              >
                <div className="absolute left-4 top-1 hidden h-8 w-8 items-center justify-center rounded-full border-2 border-accent-primary bg-background md:flex">
                  <Briefcase className="h-4 w-4 text-accent-primary" />
                </div>

                <div className="rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-accent-primary/30 hover:shadow-lg">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-semibold">{exp.role}</h3>
                      <p className="text-accent-primary font-medium">
                        {exp.company}
                      </p>
                    </div>
                    <Badge variant="secondary" className="w-fit">
                      {exp.duration}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground mb-3">
                    {exp.description}
                  </p>
                  {exp.highlights.length > 0 && (
                    <ul className="space-y-2">
                      {exp.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-primary" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
