export interface Translations {
  nav: {
    about: string;
    experience: string;
    projects: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    role: string;
    highlight: string;
    figures: { value: string; label: string }[];
    downloadCV: string;
    contactMe: string;
  };
  about: {
    title: string;
    description1: string;
    description2: string;
  };
  skills: {
    title: string;
    frontend: string;
    backend: string;
    tools: string;
  };
  experience: {
    title: string;
  };
  education: {
    title: string;
  };
  projects: {
    title: string;
    description: string;
    featured: string;
    code: string;
    demo: string;
    modifyFile: string;
  };
  contact: {
    title: string;
    subtitle: string;
  };
  footer: {
    rights: string;
    builtWith: string;
  };
}

export const translations: Record<'fr' | 'en', Translations> = {
  fr: {
    nav: {
      about: "À propos",
      experience: "Expérience",
      projects: "Projets",
      contact: "Contact"
    },
    hero: {
      eyebrow: "Étudiant en 3ᵉ année · Epitech Nantes",
      role: "Software & Cybersecurity Engineer. Je conçois des applications web full stack avec Angular, .NET et Oracle.",
      highlight: "Projet phare · PAMOA",
      figures: [
        { value: "+30 %", label: "de temps gagné pour l'équipe pilotage" },
        { value: "150 000+", label: "jours-hommes suivis sur le projet ULIS" }
      ],
      downloadCV: "Télécharger le CV",
      contactMe: "Me contacter"
    },
    about: {
      title: "À propos de moi",
      description1: "Étudiant en 3ᵉ année à Epitech Nantes, je suis passionné par le développement logiciel, la cybersécurité et la gestion de projet. Curieux, autonome et orienté résultats, j'ai développé une expertise en conception et développement d'applications web full stack, notamment avec Angular, .NET et Oracle.",
      description2: "Mon expérience chez Crédit Mutuel Leasing sur le projet PAMOA m'a permis de démontrer ma capacité à gérer des projets complexes en autonomie, tout en respectant des délais serrés et en apportant une réelle valeur ajoutée (+30% de gain de temps pour l'équipe)."
    },
    skills: {
      title: "Compétences",
      frontend: "Frontend",
      backend: "Backend",
      tools: "Outils & DevOps"
    },
    experience: {
      title: "Expérience professionnelle"
    },
    education: {
      title: "Formation"
    },
    projects: {
      title: "Projets",
      description: "Projets professionnels et projets Epitech : web full stack, réseau, rendu 3D en C++",
      featured: "À la une",
      code: "Code",
      demo: "Démo",
      modifyFile: "Modifier le fichier des projets"
    },
    contact: {
      title: "Travaillons ensemble",
      subtitle: "Vous avez un projet en tête ? Écrivez-moi"
    },
    footer: {
      rights: "Tous droits réservés.",
      builtWith: "Construit avec Next.js, React, TypeScript & Tailwind CSS"
    }
  },
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact"
    },
    hero: {
      eyebrow: "3rd year student · Epitech Nantes",
      role: "Software & Cybersecurity Engineer. I build full stack web applications with Angular, .NET and Oracle.",
      highlight: "Featured project · PAMOA",
      figures: [
        { value: "+30%", label: "time saved for the steering team" },
        { value: "150,000+", label: "man-days tracked on the ULIS project" }
      ],
      downloadCV: "Download CV",
      contactMe: "Contact me"
    },
    about: {
      title: "About Me",
      description1: "3rd year student at Epitech Nantes, I'm passionate about software development, cybersecurity and project management. Curious, autonomous and results-oriented, I've developed expertise in full stack web application design and development, particularly with Angular, .NET and Oracle.",
      description2: "My experience at Crédit Mutuel Leasing on the PAMOA project allowed me to demonstrate my ability to manage complex projects independently, while meeting tight deadlines and bringing real added value (+30% time savings for the team)."
    },
    skills: {
      title: "Skills",
      frontend: "Frontend",
      backend: "Backend",
      tools: "Tools & DevOps"
    },
    experience: {
      title: "Professional experience"
    },
    education: {
      title: "Education"
    },
    projects: {
      title: "Projects",
      description: "Professional and Epitech projects: full stack web, networking, 3D rendering in C++",
      featured: "Featured",
      code: "Code",
      demo: "Demo",
      modifyFile: "Edit projects file"
    },
    contact: {
      title: "Let's work together",
      subtitle: "Have a project in mind? Write to me"
    },
    footer: {
      rights: "All rights reserved.",
      builtWith: "Built with Next.js, React, TypeScript & Tailwind CSS"
    }
  }
};
