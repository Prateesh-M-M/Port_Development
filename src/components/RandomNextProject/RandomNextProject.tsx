import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../ProjectsSection/ProjectsSection";

export default function RandomNextProject() {
  const location = useLocation();

  const [nextProject] = useState(() => {
    const eligibleProjects = projects.filter(
      (project) =>
        project.category !== "Motion Graphics" &&
        project.link.startsWith("/projects/") &&
        project.link !== location.pathname
    );

    if (eligibleProjects.length === 0) return null;

    const randomIndex = Math.floor(
      Math.random() * eligibleProjects.length
    );

    return eligibleProjects[randomIndex];
  });

  if (!nextProject) return null;

  return (
    <div className="mt-32 border-t border-border pt-12">
      <p className="text-xs uppercase tracking-widest text-muted-foreground">
        Next Case Study
      </p>

      <Link
        to={nextProject.link}
        className="group mt-5 flex items-center gap-4 text-3xl font-bold md:text-5xl"
      >
        {nextProject.title}
        <ArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
