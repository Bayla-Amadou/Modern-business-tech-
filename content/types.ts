export type PageKey = "home" | "services" | "work" | "projects" | "about" | "contact";
export type ServiceId = "sites" | "automatisation" | "logiciels";

export type Service = {
  id: ServiceId;
  title: string;
  summary: string;
  detail: string;
  examples: { title: string; text: string }[];
  cta: string;
};

export type Picture = { src: string; alt: string; width: number; height: number };

export type Work = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  delivered: string[];
  /** null : un emplacement neutre s'affiche en attendant le visuel. */
  image: Picture | null;
  url: string | null;
};

export type Project = {
  slug: string;
  name: string;
  status: string;
  summary: string;
  detail: string[];
  image: Picture | null;
};

export type Content = {
  lang: string;
  ogLocale: string;
  routes: Record<PageKey, string>;
  meta: Record<PageKey, { title: string; description: string }>;
  nav: { page: PageKey; label: string }[];
  ui: {
    skip: string;
    menu: string;
    close: string;
    mainNav: string;
    home: string;
    discuss: string;
    imagePending: string;
    visit: string;
    newTab: string;
    delivered: string;
    whatsapp: string;
    whatsappPending: string;
    whatsappMessage: string;
    footer: string;
    notFound: { title: string; text: string; back: string };
  };
  home: {
    title: string;
    intro: string;
    primary: string;
    services: { title: string; intro: string; more: string };
    work: { title: string; intro: string; more: string };
    projects: { title: string; intro: string; more: string };
  };
  closing: { title: string; text: string };
  services: { title: string; intro: string; items: Service[] };
  work: { title: string; intro: string; items: Work[] };
  projects: { title: string; intro: string; cta: string; items: Project[] };
  about: {
    title: string;
    intro: string;
    group: { title: string; text: string[] };
    lab: { title: string; text: string[] };
    vision: { title: string; text: string[] };
    method: { title: string; steps: { title: string; text: string }[] };
  };
  contact: { title: string; intro: string; direct: string; form: FormContent };
  demo: Demo;
};

export type FormContent = {
  goal: { label: string; options: string[] };
  name: string;
  company: string;
  email: string;
  phone: string;
  type: { label: string; placeholder: string; options: { value: string; label: string }[] };
  message: string;
  messageHint: string;
  optional: string;
  privacy: string;
  submit: string;
  sending: string;
  success: { title: string; text: string; again: string };
  failure: string;
  sendByEmail: string;
  sendByWhatsapp: string;
  errors: { name: string; email: string; type: string; message: string };
};

export type Demo = {
  caption: string;
  chat: { title: string; client: string; bot: string; reply: string; confirm: string };
  request: { title: string; rows: [string, string][]; status: string };
  site: { brand: string; nav: string[]; title: string; text: string; fields: [string, string][]; button: string };
  app: { title: string; tabs: string[]; head: string[]; rows: [string, string, string][] };
};
