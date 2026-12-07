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
    lowLevel: string;
    network: string;
    cloud: string;
    apps: string;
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
      eyebrow: "Epitech Nantes, 4ᵉ année · MSc Cybersecurity, Heriot-Watt",
      role: "Cybersecurity engineer orienté bas niveau, réseau et cloud. Je construis des agents de détection eBPF, des services Go chiffrés en mTLS et des chaînes d'observabilité.",
      highlight: "Projet de fin d'études · Orion",
      figures: [
        { value: "eBPF + ETW", label: "agents bas niveau en Go, sous Linux et Windows" },
        { value: "mTLS", label: "télémétrie chiffrée de l'agent jusqu'au cloud" },
        { value: "< 30 s", label: "objectif pour détecter et bloquer une anomalie" }
      ],
      downloadCV: "Télécharger le CV",
      contactMe: "Me contacter"
    },
    about: {
      title: "À propos de moi",
      description1: "Étudiant en 4ᵉ année à Epitech Nantes et en MSc Computer Science for Cybersecurity à Heriot-Watt University (Édimbourg), je me spécialise en cybersécurité côté système : programmation bas niveau, réseau et infrastructure cloud. Chef de projet d'Orion, notre projet de fin d'études, je pilote l'équipe et contribue à toute la plateforme : agents de détection eBPF et ETW, télémétrie chiffrée en mTLS et infrastructure cloud.",
      description2: "Mes expériences en développement chez AS 24 et au Crédit Mutuel Leasing m'ont appris à livrer en production : nouvelles fonctionnalités, correctifs d'incidents, observabilité de bout en bout et outils de pilotage utilisés au quotidien (+30 % de temps gagné pour l'équipe sur PAMOA)."
    },
    skills: {
      title: "Compétences",
      lowLevel: "Bas niveau & systèmes",
      network: "Réseau & sécurité",
      cloud: "Cloud & DevOps",
      apps: "Développement applicatif"
    },
    experience: {
      title: "Expérience professionnelle"
    },
    education: {
      title: "Formation"
    },
    projects: {
      title: "Projets",
      description: "Projet de fin d'études, projets Epitech et projets professionnels : sécurité système, réseau, bas niveau et web",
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
      eyebrow: "Epitech Nantes, 4th year · MSc Cybersecurity, Heriot-Watt",
      role: "Cybersecurity engineer focused on low-level, networking and cloud. I build eBPF detection agents, mTLS-encrypted Go services and observability pipelines.",
      highlight: "Final-year project · Orion",
      figures: [
        { value: "eBPF + ETW", label: "low-level agents in Go, on Linux and Windows" },
        { value: "mTLS", label: "telemetry encrypted from the agent to the cloud" },
        { value: "< 30 s", label: "target to detect and block an anomaly" }
      ],
      downloadCV: "Download CV",
      contactMe: "Contact me"
    },
    about: {
      title: "About Me",
      description1: "4th year student at Epitech Nantes and MSc Computer Science for Cybersecurity student at Heriot-Watt University (Edinburgh), I specialise in systems-side security: low-level programming, networking and cloud infrastructure. As project lead on Orion, our final-year project, I run the team and contribute to the whole platform: eBPF and ETW detection agents, mTLS-encrypted telemetry and cloud infrastructure.",
      description2: "My development roles at AS 24 and Crédit Mutuel Leasing taught me to ship to production: new features, incident hotfixes, end-to-end observability and steering tools used every day (+30% time saved for the team on PAMOA)."
    },
    skills: {
      title: "Skills",
      lowLevel: "Low-level & systems",
      network: "Networking & security",
      cloud: "Cloud & DevOps",
      apps: "Application development"
    },
    experience: {
      title: "Professional experience"
    },
    education: {
      title: "Education"
    },
    projects: {
      title: "Projects",
      description: "Final-year project, Epitech and professional projects: systems security, networking, low-level and web",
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
