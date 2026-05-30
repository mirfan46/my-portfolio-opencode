import { projects as allProjects, experiences as allExperiences, posts as allPosts } from "../../.velite";
import type { Project, Experience, Post } from "../../.velite";

export function getProjects(): Project[] {
  return allProjects.sort(
    (a: Project, b: Project) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((p: Project) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getProjects().find((p: Project) => p.slug === slug);
}

export function getProjectCategories(): string[] {
  const projects = getProjects();
  return [...new Set(projects.map((p: Project) => p.category))];
}

export function getExperiences(): Experience[] {
  return allExperiences.sort(
    (a: Experience, b: Experience) => b.order - a.order
  );
}

export function getPosts(): Post[] {
  return allPosts
    .filter((p: Post) => p.published)
    .sort(
      (a: Post, b: Post) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    );
}

export function getPostBySlug(slug: string): Post | undefined {
  return getPosts().find((p: Post) => p.slug === slug);
}
