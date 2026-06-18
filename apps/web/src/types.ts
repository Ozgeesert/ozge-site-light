export type Lang = 'tr' | 'en';

export interface Skill {
  name: string;
  key: boolean;
}

export interface Stat {
  id: string;
  tag: string;
  value: string;
  desc: string;
  source: string;
}

export interface SkillGroup {
  id: string;
  heading: string;
  skills: Skill[];
}

export interface Experience {
  id: string;
  period: string;
  role: string;
  org: string;
  live: boolean;
  highlights: string[];
  /** Optional short label (e.g. "career break") shown as a soft accent. */
  soft?: boolean;
}

export interface Industry {
  id: string;
  code: string;
  title: string;
  subtitle: string;
}

export interface NamedEntry {
  id: string;
  title: string;
  meta: string;
}

export interface SectionHead {
  id: string;
  title: string;
  note: string;
}

export interface Profile {
  name: string;
  role: string;
  lead: string;
  location: string;
  mode: string;
  email: string;
  linkedin: string;
  english: string;
  degree: string;
  /** Path to the language-specific CV PDF, served from /public. */
  cv: string;
}

/**
 * Everything textual on the site for a single language. One lookup by
 * language gives a fully-rendered, self-contained page — so the TR ⇄ EN
 * toggle swaps the entire experience instantly and works offline.
 */
export interface LocalizedContent {
  profile: Profile;
  topbarStatus: string;
  nav: { about: string; results: string; skills: string; work: string; contact: string };
  hero: {
    eyebrow: string;
    ctaCv: string;
    ctaContact: string;
    ctaLinkedin: string;
    checklist: string[];
    buildPassed: string;
    portraitBadge: string;
    signature: string;
  };
  about: {
    head: SectionHead;
    paragraphs: string[];
    meta: [string, string][];
  };
  results: { head: SectionHead; stats: Stat[] };
  skills: { head: SectionHead; groups: SkillGroup[] };
  experience: { head: SectionHead; nowLabel: string; jobs: Experience[] };
  industries: { head: SectionHead; items: Industry[] };
  education: {
    head: SectionHead;
    eduLabel: string;
    certLabel: string;
    langLabel: string;
    education: NamedEntry[];
    certifications: NamedEntry[];
    languages: NamedEntry[];
  };
  contact: {
    head: SectionHead;
    line1: string;
    line2: string;
    green: string;
    sub: string;
    fName: string;
    fEmail: string;
    fMessage: string;
    pName: string;
    pEmail: string;
    pMessage: string;
    submit: string;
    sending: string;
  };
  footer: string;
}

export interface ContactInput {
  name: string;
  email: string;
  message: string;
  company?: string; // honeypot
}
