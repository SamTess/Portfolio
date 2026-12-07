"use client";

import { motion, MotionConfig } from "framer-motion";
import { Github, Linkedin, Mail, Download, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Section } from "@/components/Section";
import { ExperienceCard } from "@/components/ExperienceCard";
import { EducationCard } from "@/components/EducationCard";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experiences";
import { educationList } from "@/data/education";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useState } from "react";

const GITHUB_URL = "https://github.com/SamTess";
const LINKEDIN_URL = "https://linkedin.com/in/samuel-tesson";
const EMAIL = "samuel.tesson@epitech.eu";

export default function Home() {
  const { t, language } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { id: "about", label: t.nav.about },
    { id: "experience", label: t.nav.experience },
    { id: "projects", label: t.nav.projects },
    { id: "skills", label: t.skills.title },
    { id: "education", label: t.education.title },
    { id: "contact", label: t.nav.contact },
  ];

  const skillGroups = [
    { title: t.skills.lowLevel, skills: ["C", "C++", "Go", "eBPF", "ETW", "Linux", "Bash", "PowerShell"] },
    { title: t.skills.network, skills: ["TCP/IP", "Sockets", "gRPC", "mTLS", "Wireshark", "Nmap", "Burp Suite", "Metasploit", "OWASP Top 10", "Active Directory"] },
    { title: t.skills.cloud, skills: ["Docker", "Kubernetes", "Terraform", "Ansible", "Jenkins", "ClickHouse", "Observability", "Git"] },
    { title: t.skills.apps, skills: ["Angular", "TypeScript", "React", "Next.js", ".NET 8", "C#", "Java 21", "Spring Boot", "Oracle", "PostgreSQL"] },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background">
        {/* Navigation */}
        <nav className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
          <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
            <a href="#" className="flex items-center gap-2 font-medium">
              <span className="size-2 rounded-full bg-brand" aria-hidden />
              Samuel Tesson
            </a>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <div className="ml-3 flex items-center gap-1">
                <Button variant="ghost" size="icon" asChild>
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <Github className="size-4" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Linkedin className="size-4" />
                  </a>
                </Button>
                <LanguageToggle />
              </div>
            </div>

            {/* Mobile Navigation */}
            <div className="flex items-center gap-2 lg:hidden">
              <LanguageToggle />
              <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Menu">
                    <Menu className="size-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[260px] px-4">
                  <SheetTitle className="sr-only">Menu</SheetTitle>
                  <div className="mt-12 flex flex-col gap-1">
                    {navLinks.map((link) => (
                      <a
                        key={link.id}
                        href={`#${link.id}`}
                        onClick={() => setIsMenuOpen(false)}
                        className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors duration-150 hover:bg-secondary hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-1 border-t border-border px-1 pt-4">
                    <Button variant="ghost" size="icon" asChild>
                      <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                        <Github className="size-4" />
                      </a>
                    </Button>
                    <Button variant="ghost" size="icon" asChild>
                      <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                        <Linkedin className="size-4" />
                      </a>
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </nav>

        {/* Hero */}
        <header className="mx-auto max-w-5xl px-6 pt-16 pb-20 md:pt-28 md:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid items-center gap-12 md:grid-cols-[1.4fr_1fr]"
          >
            <div>
              <p className="font-mono text-sm text-muted-foreground">{t.hero.eyebrow}</p>
              <h1 className="mt-4 text-5xl font-medium leading-[1.05] tracking-[-0.03em] md:text-7xl">
                Samuel Tesson
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                {t.hero.role}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="h-11">
                  <a href={language === "en" ? "/cv-en.pdf" : "/cv.pdf"} download>
                    <Download className="size-4" />
                    {t.hero.downloadCV}
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-11">
                  <a href="#contact">
                    <Mail className="size-4" />
                    {t.hero.contactMe}
                  </a>
                </Button>
              </div>
            </div>

            {/* Featured project figures */}
            <Card className="gap-0 overflow-hidden py-0">
              <div className="flex items-center gap-2 border-b border-border px-5 py-3 font-mono text-xs text-muted-foreground">
                <span className="size-1.5 rounded-full bg-brand" aria-hidden />
                {t.hero.highlight}
              </div>
              <div className="divide-y divide-border">
                {t.hero.figures.map((figure, index) => (
                  <div key={figure.value} className="px-5 py-5">
                    <p className={`text-4xl font-medium tracking-tight tabular-nums ${index === 0 ? "text-brand" : ""}`}>
                      {figure.value}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">{figure.label}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-border bg-secondary/60 px-5 py-3 font-mono text-xs text-muted-foreground">
                Go · eBPF · gRPC · ClickHouse
              </div>
            </Card>
          </motion.div>
        </header>

        <Section id="about" title={t.about.title}>
          <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>{t.about.description1}</p>
            <p>{t.about.description2}</p>
          </div>
        </Section>

        <Section id="experience" title={t.experience.title}>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <ExperienceCard key={exp.id} experience={exp} />
            ))}
          </div>
        </Section>

        <Section id="projects" title={t.projects.title} description={t.projects.description}>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </Section>

        <Section id="skills" title={t.skills.title}>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-medium">{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="px-2.5 py-1 text-sm font-normal">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="education" title={t.education.title}>
          <div className="space-y-4">
            {educationList.map((edu) => (
              <EducationCard key={edu.id} education={edu} />
            ))}
          </div>
        </Section>

        <Section id="contact" title={t.contact.title} description={t.contact.subtitle}>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-11">
              <a href={`mailto:${EMAIL}`}>
                <Mail className="size-4" />
                {EMAIL}
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-11">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                <Github className="size-4" />
                GitHub
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-11">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                <Linkedin className="size-4" />
                LinkedIn
              </a>
            </Button>
          </div>
        </Section>

        <footer className="border-t border-border">
          {/* year is computed at build time on the static export, so it can differ from the client's */}
          <div
            className="mx-auto max-w-5xl px-6 py-8 font-mono text-xs text-muted-foreground"
            suppressHydrationWarning
          >
            © {new Date().getFullYear()} Samuel Tesson. {t.footer.rights}
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
