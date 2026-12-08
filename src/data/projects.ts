import type { ImageMetadata } from "astro";
import type { SoftwareId } from "./software";
import imageADA01 from "../assets/projects/imageADA01.png";
import imageADA02 from "../assets/projects/imageADA02.png";
import imageADA03 from "../assets/projects/imageADA03.png";
import imageADA04 from "../assets/projects/imageADA04.png";
import imageJumelages01 from "../assets/projects/imageJUMELAGES01.png";
import imageJumelages02 from "../assets/projects/imageJUMELAGES02.png";
import imageJumelages03 from "../assets/projects/imageJUMELAGES03.png";
import imageJumelages04 from "../assets/projects/imageJUMELAGES04.png";
import imageJumelages05 from "../assets/projects/imageJUMELAGES05.png";
import imageJumelages06 from "../assets/projects/imageJUMELAGES06.png";
import imageLuminix01 from "../assets/projects/imageLUMINIX01.png";
import imageLuminix02 from "../assets/projects/imageLUMINIX02.png";
import imageLuminix03 from "../assets/projects/imageLUMINIX03.png";
import imageLuminix04 from "../assets/projects/imageLUMINIX04.png";
import imageLuminix05 from "../assets/projects/imageLUMINIX05.png";
import imageLuminix06 from "../assets/projects/imageLUMINIX06.png";
import imageLuminix07 from "../assets/projects/imageLUMINIX07.png";
import imageLuminix08 from "../assets/projects/imageLUMINIX08.png";
import imageOriento01 from "../assets/projects/imageORIENTO01.jpg";
import imageOriento02 from "../assets/projects/imageORIENTO02.png";
import imageOriento03 from "../assets/projects/imageORIENTO03.png";
import imageOriento04 from "../assets/projects/imageORIENTO04.png";
import imageOriento05 from "../assets/projects/imageORIENTO05.png";
import imageOriento06 from "../assets/projects/imageORIENTO06.png";

export type ProjectTheme = "electric" | "coral" | "amber";
export type ImageLayout = "a" | "b" | "c";

export interface ProjectImage {
  src: ImageMetadata;
  alt: string;
}

export interface ProjectTag {
  label: string;
  tone: ProjectTheme;
}

export interface HeroPlacement {
  x: string;
  y: string;
  layout: ImageLayout;
  origin: "left top" | "right top" | "left bottom" | "right bottom";
  captionBottom?: string;
}

export interface ProjectSection {
  title: string;
  paragraphs: string[];
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  link?: {
    href: string;
    label: string;
  };
  sections: ProjectSection[];
  role: string;
  year: string;
  // Use IDs from data/software.ts so labels and logo paths stay centralized.
  tools: SoftwareId[];
  theme: ProjectTheme;
  tags: ProjectTag[];
  hero: HeroPlacement;
  images: ProjectImage[];
}

// First three images form the preview; images from the fourth onward appear in the gallery.
export const projects: Project[] = [
  {
    slug: "ada",
    title: "ADA",
    description:
      "Le projet ADA avait pour but de mettre en lumière Ada Lovelace, pionnière de l'informatique et victime de l'effet Matilda, à travers un site web retraçant ses innovations et expliquant ce phénomène d'invisibilisation des femmes dans les sciences.",
    sections: [
      {
        title: "Invisibilisation des femmes dans les sciences",
        paragraphs: [
          "Les femmes ont toujours joué un rôle crucial dans la science, pourtant leur contribution a fréquemment été minimisée, oubliée ou attribuée à tort à des collègues masculins. Cette injuste sous-estimation, encore trop peu connue aujourd'hui, alimente une sous-représentation persistante des femmes dans les sciences et dans la médiatisation des savoirs scientifiques.",
          "Parmi ces figures oubliées, Ada Lovelace se distingue comme une véritable pionnière. Née en 1815, elle est la fille du célèbre poète Lord Byron et d'une mère passionnée de mathématiques, qui lui transmet un goût précoce pour les sciences. Ada devient au fil du temps la principale collaboratrice de son temps, Charles Babbage, inventeur de la machine analytique, un ancêtre de l'ordinateur moderne.",
        ],
      },
      {
        title: "Une démarche par étapes",
        paragraphs: [
          "Notre démarche s'est construite en plusieurs étapes : d'abord un dossier de communication, puis la conception des maquettes, et enfin le développement du site final, tout en intégrant les retours reçus lors de nos soutenances intermédiaires.",
        ],
      },
    ],
    role: "Communication, Design & Développement web",
    year: "2025",
    tools: ["figma", "html", "css", "javascript"],
    theme: "electric",
    tags: [
      { label: "Site Web", tone: "electric" },
      { label: "Effet Matilda", tone: "coral" },
      { label: "Histoire", tone: "amber" },
    ],
    hero: {
      x: "4%",
      y: "10%",
      layout: "a",
      origin: "left top",
    },
    images: [
      {
        src: imageADA01,
        alt: "Affiche de présentation du projet Ada Lovelace avec textes et visuels.",
      },
      {
        src: imageADA02,
        alt: "Maquette du site web ADA montrant le titre et des éléments graphiques.",
      },
      { src: imageADA03, alt: "Capture du site web ADA." },
      { src: imageADA04, alt: "Planche de direction artistique du site ADA avec logo, couleurs et typographies." },
    ],
  },

  {
    slug: "jumelages-festival",
    title: "Jumelages festival",
    description:
      "Une identité de festival qui fait dialoguer folk et musique régionale, des premières affiches aux déclinaisons numériques.",
    sections: [
      {
        title: "Une identité inspirée par la musique",
        paragraphs: [
          "Jumelages Festival imagine un rendez-vous à Montbéliard autour de deux univers : la folk et les musiques régionales. L’identité s’appuie sur des images de ciel, de guitare et de vinyle pour installer une ambiance à la fois musicale et conviviale.",
        ],
      },
      {
        title: "Une composition faite de rencontres",
        paragraphs: [
          "Les lettres découpées, les couleurs franches et les images assemblées donnent au projet un ton spontané. Le contraste entre les caractères et les fonds illustrés permet de rendre les informations du festival immédiatement repérables.",
        ],
      },
      {
        title: "Une affiche pensée pour plusieurs formats",
        paragraphs: [
          "L’affiche principale pose les repères du festival : le lieu, la période et les deux sensibilités musicales. La composition se décline ensuite en formats verticaux et horizontaux, pour garder une identité cohérente sur les supports imprimés et les réseaux sociaux.",
        ],
      },
    ],
    role: "Direction artistique & design graphique",
    year: "2025",
    tools: ["figma"],
    theme: "coral",
    tags: [
      { label: "Identité visuelle", tone: "coral" },
      { label: "Folk & musique régionale", tone: "amber" },
      { label: "Événement", tone: "electric" },
    ],
    hero: {
      x: "74%",
      y: "48%",
      layout: "b",
      origin: "right bottom",
    },
    images: [
      {
        src: imageJumelages01,
        alt: "Affiche principale du Jumelages Festival, avec un ciel bleu, une guitare et une typographie découpée.",
      },
      {
        src: imageJumelages02,
        alt: "Affiche verticale du festival mêlant couleurs vives, guitare, vinyle et éléments de collage.",
      },
      {
        src: imageJumelages05,
        alt: "Déclinaison illustrée du festival autour d’une guitare, d’un vinyle et d’un ciel bleu.",
      },
      {
        src: imageJumelages03,
        alt: "Déclinaison horizontale de l’identité Jumelages Festival pour un format bannière.",
      },
      {
        src: imageJumelages04,
        alt: "Affiche verticale alternative avec les lettres de Jumelages disposées en collage.",
      },
      {
        src: imageJumelages06,
        alt: "Affiche du festival avec guitare, appareil photo et collage folk régional.",
      },
    ],
  },
  {
    slug: "luminix",
    title: "LUMINIX",
    description:
      "Le projet LUMINIX avait pour but de promouvoir un festival en créant son site web à partir d’une maquette Figma complète.",
    sections: [
      {
        title: "Une identité qui donne le ton",
        paragraphs: [
          "LUMINIX est un festival dédié aux musiques électroniques, au DJ et au reggae. Son univers visuel associe un fond noir, une typographie lumineuse et des accents magenta pour installer une ambiance nocturne dès l’accueil.",
        ],
      },
      {
        title: "Une maquette mobile pensée dans Figma",
        paragraphs: [
          "La maquette mobile organise les pages du site en écrans lisibles : accueil, programmation, artistes et informations pratiques. Les boutons et les blocs de contenu facilitent le parcours sur téléphone.",
        ],
      },
      {
        title: "Du programme aux informations pratiques",
        paragraphs: [
          "Les pages détaillent le programme, les artistes, les scènes, les tarifs et les accès. Le même système graphique accompagne les visiteurs de la découverte du festival jusqu’à la préparation de leur venue.",
        ],
      },
    ],
    role: "Intégration Web",
    year: "2026",
    theme: "electric",
    tags: [
      { label: "Site web", tone: "electric" },
      { label: "Festival", tone: "coral" },
      { label: "Maquette", tone: "amber" },
    ],
    hero: {
      x: "74%",
      y: "14%",
      layout: "c",
      origin: "right top",
      captionBottom: "8rem",
    },
    tools: ["figma", "html", "css", "javascript"],
    images: [
      { src: imageLuminix01, alt: "Cover de la page d’accueil LUMINIX et programmation du festival." },
      { src: imageLuminix02, alt: "Vue d’ensemble de la maquette mobile LUMINIX dans Figma." },
      { src: imageLuminix07, alt: "Page de présentation du festival et de son univers musical." },
      { src: imageLuminix03, alt: "Maquette de navigation mobile du site LUMINIX." },
      { src: imageLuminix04, alt: "Maquette de la programmation LUMINIX pour l’année 2026." },
      { src: imageLuminix05, alt: "Maquette du formulaire de contact du festival." },
      { src: imageLuminix06, alt: "Écran de connexion de l’espace du festival." },
      { src: imageLuminix08, alt: "Planche de références et de visuels de la maquette LUMINIX dans Figma." },
    ],
  },
  {
    slug: "oriento",
    title: "ORIENTO",
    description:
      "Un projet d’équipe qui rassemble les démarches étudiantes, que ce soit logement, études, impôts et assurances, dans une application web claire et accessible.",
    link: {
      href: "https://oriento.virgile-esnaux.fr/landing-page",
      label: "Visiter le site Oriento",
    },
    sections: [
      {
        title: "Un espace pour les démarches étudiantes",
        paragraphs: [
          "Oriento centralise les informations et outils utiles pour la vie étudiante : logement, études, impôts et assurances. L’objectif est de rendre ces démarches plus simples à comprendre et à suivre.",
        ],
      },
      {
        title: "Des parcours conçus en équipe",
        paragraphs: [
          "Réalisé en première année de BUT MMI avec Titouan Perros et Evan Gichtenaere, le projet nous a menés de la conception des maquettes Figma à l’intégration en HTML, CSS et JavaScript. Nous avons travaillé à rendre les contenus lisibles et les étapes faciles à parcourir.",
        ],
      },
      {
        title: "Trouver les formations autour de soi",
        paragraphs: [
          "Une API de localisation permet de rechercher des établissements universitaires autour d’une ville et de les afficher sur une carte. Le projet nous a aussi appris à collaborer proprement avec GitHub et à organiser le travail dans un dépôt partagé.",
        ],
      },
    ],
    role: "Conception, design et développement web en équipe",
    year: "2026",
    tools: ["html", "css", "javascript", "figma", "github"],
    theme: "electric",
    tags: [
      { label: "Application web", tone: "electric" },
      { label: "Vie étudiante", tone: "coral" },
      { label: "API", tone: "amber" },
    ],
    hero: {
      x: "4%",
      y: "54%",
      layout: "a",
      origin: "left bottom",
    },
    images: [
      {
        src: imageOriento01,
        alt: "Page d’accueil d’Oriento, avec son identité bleue et des illustrations d’espaces étudiants.",
      },
      {
        src: imageOriento02,
        alt: "Planche présentant les composants et les parcours de l’application Oriento.",
      },
      {
        src: imageOriento03,
        alt: "Carte interactive de recherche des établissements universitaires par localisation.",
      },
      {
        src: imageOriento04,
        alt: "Écran de parcours étudiant avec une liste de démarches à accomplir.",
      },
      {
        src: imageOriento05,
        alt: "Page d’accueil du site Oriento présentant les services pour les démarches étudiantes.",
      },
      {
        src: imageOriento06,
        alt: "Recherche d’établissements universitaires et résultats de localisation dans Oriento.",
      },
    ],
  },
];

export const previewImages = (project: Project) => project.images.slice(0, 3);
export const galleryImages = (project: Project, storyImageCount: number) =>
  project.images.slice(Math.max(3, storyImageCount));
