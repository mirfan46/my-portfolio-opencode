"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ScrollReveal from "@/components/motion/scroll-reveal";
import StaggerContainer from "@/components/motion/stagger-container";
import type { Project } from "../../../.velite";

interface ProjectsProps {
  projects: Project[];
  categories: string[];
}

export default function Projects({
  projects,
  categories,
}: ProjectsProps) {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 sm:py-32 bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Projects
            </h2>
            <div className="mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary" />
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            <Button
              variant={activeCategory === "All" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory("All")}
              className="rounded-full"
            >
              All
            </Button>
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={activeCategory === cat ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(cat)}
                className="rounded-full"
              >
                {cat}
              </Button>
            ))}
          </div>
        </ScrollReveal>

        <StaggerContainer staggerDelay={0.1}>
          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((project) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <div
                    onClick={() => router.push(project.permalink)}
                    className="cursor-pointer"
                  >
                    <Card className="group h-full overflow-hidden border-border bg-card hover:border-accent-primary/50 transition-all duration-300">
                      <div className="relative h-48 overflow-hidden bg-muted">
                        <div className="flex h-full items-center justify-center text-muted-foreground">
                          Thumbnail
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center gap-3 bg-background/60 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                          {project.links?.live && (
                            <a
                              href={project.links.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="flex size-8 items-center justify-center rounded-lg border border-border bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] transition-colors"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          )}
                          {project.links?.github && (
                            <a
                              href={project.links.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="flex size-8 items-center justify-center rounded-lg border border-border bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] transition-colors"
                            >
                              <Code2 className="h-4 w-4" />
                            </a>
                          )}
                        </div>
                      </div>
                      <CardHeader>
                        <CardTitle className="text-lg">
                          {project.title}
                        </CardTitle>
                        <CardDescription>
                          {project.description}
                        </CardDescription>
                      </CardHeader>
                      <CardFooter className="flex flex-wrap gap-2">
                        {project.tags.slice(0, 4).map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </CardFooter>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </StaggerContainer>
      </div>
    </section>
  );
}
