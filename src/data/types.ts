export interface Education {
  institution: string;
  degree: string;
  duration: string;
  location: string;
}

export interface TechnicalSkill {
  category: string;
  items: string[];
}

export interface Experience {
  company: string;
  link?: string;
  position: string;
  duration: string;
  location: string;
  remote?: boolean;
  description: string[];
  technologies?: string;
}

export interface Project {
  title: string;
  /** Source code or store listing. */
  link?: string;
  duration: string;
  technologies: string;
  description: string[];
  /** Where people can try it (store page, website, package page). */
  liveLink?: string;
  /** Featured projects get a large card at the top of the section. */
  featured?: boolean;
  /** Short label shown on the card, e.g. "Play Store", "pub.dev". */
  platform?: string;
}

export interface Extracurricular {
  title: string;
  description: string;
}

export interface ProfileData {
  name: string;
  /** Headline role shown in the hero. */
  role: string;
  /** One or two sentences under the name in the hero. */
  tagline: string;
  /** Paragraphs for the About section. */
  about: string[];
  /** Shows the "Open to opportunities" badge in the hero. */
  openToWork: boolean;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  youtube: string;
  resume: string;
  cv: string;
  education: Education[];
  coursework: string[];
  technicalSkills: TechnicalSkill[];
  experiences: Experience[];
  projects: Project[];
  extracurricular: Extracurricular[];
}
