export type Lang = 'es' | 'en';

export interface GatarsisArea {
  id: string;
  name: string;
  image: string;
  alt: string;
  text: string;
}

export interface Job {
  company: string;
  role: string;
  period: string;
  points: string[];
}

export interface Project {
  name: string;
  kind: string;
  text: string;
  stack: string;
  image: string;
  url: string;
  code?: string;
}

export interface Content {
  meta: { title: string; description: string };
  nav: {
    skip: string;
    label: string;
    gatarsis: string;
    experience: string;
    projects: string;
    contact: string;
    switchLang: string;
    theme: string;
    newTab: string;
  };
  hero: { title: string; intro: string; status: string; primary: string; cv: string; portraitAlt: string };
  gatarsis: {
    title: string;
    intro: string;
    built: string;
    figures: { value: string; label: string }[];
    figuresNote: string;
    areasLabel: string;
    areas: GatarsisArea[];
    race: {
      title: string;
      text: string;
      run: string;
      again: string;
      idle: string;
      running: string;
      result: string;
      note: string;
      noteLink: string;
    };
    payment: { title: string; replay: string; steps: { name: string; text: string }[] };
    links: { site: string; front: string; back: string };
  };
  experience: {
    title: string;
    jobs: Job[];
    stackTitle: string;
    stack: { name: string; items: string }[];
  };
  projects: { title: string; list: Project[]; visit: string; code: string };
  contact: {
    title: string;
    text: string;
    copy: string;
    copied: string;
    cv: string;
    form: {
      title: string;
      name: string;
      email: string;
      message: string;
      errorName: string;
      errorEmail: string;
      errorMessage: string;
      send: string;
      sending: string;
      sent: string;
      failed: string;
    };
  };
  footer: { made: string; top: string };
}
