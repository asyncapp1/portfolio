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
  /** Logo image URLs to try in order; a letter is shown if none load. */
  logo?: string[];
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
  /** Coloured card in "My work", under the summary; leave out to list the project only under Projects. `name` is a shorter title; `wordmark` is a full logo shown instead of it. */
  card?: { name?: string; color: string; summary: string; wordmark?: string };
  /** Logo image URLs to try in order; a letter is shown if none load. */
  logo?: string[];
  /** Tile colour behind the logo, for artwork that needs a dark background. */
  logoBackground?: string;
  /** Full logo that spells out the name, per theme. Replaces both the logo tile and the written title. */
  wordmark?: { light: string; dark: string };
  /** Source code or store listing. */
  link?: string;
  duration: string;
  technologies: string;
  description: string[];
  /** Where people can try it (store page, website, package page). */
  liveLink?: string;
  /** Optional second link, e.g. the Play Store page next to a website. */
  storeLink?: string;
  /** Featured projects are listed first. */
  featured?: boolean;
  /** Short label shown on the card, e.g. "Play Store", "pub.dev". */
  platform?: string;
}

export interface Achievement {
  title: string;
  description: string;
}

export interface YouTubeVideo {
  /** The id from the video URL: youtube.com/watch?v=<id> or youtu.be/<id>. */
  id: string;
  title: string;
  /** Optional one-line summary shown under the title. */
  description?: string;
  /** Optional, e.g. "Mar 2025". */
  published?: string;
  /** Optional, e.g. "12K views". */
  views?: string;
}

export interface YouTubeChannel {
  name: string;
  handle: string;
  url: string;
  description: string;
  topics: string[];
  /** Optional, e.g. "1.2K subscribers". Hidden when empty. */
  subscribers?: string;
  /** Videos shown as cards. The first one is shown large. */
  videos: YouTubeVideo[];
}

export interface ProfileData {
  name: string;
  /** Line under the name at the top of the page. */
  role: string;
  /** Paragraphs for the Summary section. */
  about: string[];
  /** A product to highlight at the top of the page. */
  spotlight?: {
    name: string;
    /** Logo image URLs to try in order; a letter is shown if none load. */
    logo?: string[];
    url: string;
    storeUrl?: string;
    text: string;
  };
  /** Shows "Open to new opportunities" under the name. */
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
  youtubeChannel: YouTubeChannel;
  projects: Project[];
  achievements: Achievement[];
}
