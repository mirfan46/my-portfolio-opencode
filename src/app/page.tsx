import { projects as allProjects, experiences } from "../../.velite";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Projects from "@/components/sections/projects";
import Experience from "@/components/sections/experience";
import Skills from "@/components/sections/skills";
import Contact from "@/components/sections/contact";

const categories = [
  ...new Set(allProjects.map((p) => p.category)),
];

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects projects={allProjects} categories={categories} />
      <Experience experiences={experiences} />
      <Skills />
      <Contact />
    </>
  );
}
