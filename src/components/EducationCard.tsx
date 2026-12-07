"use client";

import { Card } from "@/components/ui/card";
import { EntryHeader } from "@/components/ExperienceCard";
import { Education } from "@/data/education";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

export function EducationCard({ education }: { education: Education }) {
  const { language } = useLanguage();

  return (
    <Card className="gap-4 p-6">
      <EntryHeader
        logo={education.logo}
        title={education.degree[language]}
        subtitle={education.school[language]}
        period={education.period[language]}
      />
      <p className={cn("text-sm leading-relaxed text-muted-foreground", education.logo && "sm:ml-16")}>
        {education.description[language]}
      </p>
    </Card>
  );
}
