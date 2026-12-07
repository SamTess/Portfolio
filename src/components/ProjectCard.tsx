"use client";

import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";
import { Project } from "@/data/projects";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

export function ProjectCard({ project }: { project: Project }) {
  const { language, t } = useLanguage();

  return (
    <Card
      className={cn(
        "gap-4 p-6 transition-colors duration-150 hover:border-foreground/20",
        project.featured && "md:col-span-2"
      )}
    >
      {project.image && (
        <Image
          src={project.image}
          alt={project.title[language]}
          width={1200}
          height={675}
          className="aspect-video w-full rounded-md border border-border object-cover"
        />
      )}
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-medium leading-snug">{project.title[language]}</h3>
        {project.featured && (
          <span className="flex shrink-0 items-center gap-2 font-mono text-xs text-brand">
            <span className="size-1.5 rounded-full bg-brand" aria-hidden />
            {t.projects.featured}
          </span>
        )}
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">{project.description[language]}</p>
      <div className="flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <Badge key={tech} variant="secondary" className="font-normal">
            {tech}
          </Badge>
        ))}
      </div>
      {(project.github || project.link) && (
        <div className="mt-auto flex gap-2 pt-2">
          {project.github && (
            <Button variant="outline" size="sm" asChild>
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <Github className="size-4" />
                {t.projects.code}
              </a>
            </Button>
          )}
          {project.link && (
            <Button variant="outline" size="sm" asChild>
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="size-4" />
                {t.projects.demo}
              </a>
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}
