import type { ImageMetadata } from "astro";
import affinityIcon from "../assets/projects/Affinity_(App)_Logo.svg.webp";
import cssIcon from "../assets/projects/CSS3_logo_and_wordmark.svg.webp";
import davinciIcon from "../assets/projects/DaVinci_Resolve_Studio.png";
import figmaIcon from "../assets/projects/Figma-logo.svg";
import htmlIcon from "../assets/projects/HTML5_logo_and_wordmark.svg.webp";
import javaIcon from "../assets/projects/Java_Logo.svg";
import javascriptIcon from "../assets/projects/Unofficial_JavaScript_logo_2.svg.webp";
import phpIcon from "../assets/projects/PHP-logo.svg.webp";
import githubIcon from "../assets/projects/github_logo.png";

export interface SoftwareItem {
  id: string;
  name: string;
  icon?: ImageMetadata;
}

// Add or replace a logo here. These IDs are the values used by project.tools.
export const software = [
  { id: "affinity", name: "Affinity", icon: affinityIcon },
  { id: "davinci", name: "DaVinci Resolve", icon: davinciIcon },
  { id: "figma", name: "Figma", icon: figmaIcon },
  { id: "html", name: "HTML", icon: htmlIcon },
  { id: "css", name: "CSS", icon: cssIcon },
  { id: "javascript", name: "JavaScript", icon: javascriptIcon },
  { id: "java", name: "Java", icon: javaIcon },
  { id: "php", name: "PHP", icon: phpIcon },
  { id: "github", name: "GitHub", icon: githubIcon },
] as const satisfies readonly SoftwareItem[];

export type SoftwareId = (typeof software)[number]["id"];
