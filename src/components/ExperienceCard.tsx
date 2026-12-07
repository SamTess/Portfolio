"use client";

import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Experience } from "@/data/experiences";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

interface EntryHeaderProps {
  logo?: string;
  title: string;
  subtitle: string;
  period: string;
}

// Shared by experience and education entries
export function EntryHeader({ logo, title, subtitle, period }: EntryHeaderProps) {
  return (
    <div className="flex items-start gap-4">
      {logo && (
        <Image
          src={logo}
          alt=""
          width={48}
          height={48}
          className="size-12 shrink-0 rounded-lg border border-border bg-white object-contain p-1"
        />
      )}
      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h3 className="text-lg font-medium leading-snug">{title}</h3>
          <span className="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">{period}</span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  );
}

export function ExperienceCard({ experience }: { experience: Experience }) {
  const { language } = useLanguage();

  return (
    <Card className="gap-4 p-6">
      <EntryHeader
        logo={experience.logo}
        title={experience.role[language]}
        subtitle={experience.company[language]}
        period={experience.period[language]}
      />
      <ul className={cn("list-disc space-y-2 pl-4 text-sm leading-relaxed text-muted-foreground marker:text-foreground/30", experience.logo && "sm:ml-16")}>
        {experience.description[language].map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </Card>
  );
}
