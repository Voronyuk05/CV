/**
 * Curriculum content. Replace every `{ slot: "..." }` with a plain string
 * when you have the fact. Slots render on the page as [square brackets].
 */

export type Slot = { readonly slot: string };

export type Line = string | Slot;

export function isSlot(line: Line): line is Slot {
  return typeof line !== "string";
}

export const repositoryUrl =
  "https://git.kpi.fei.tuke.sk/python/2026/ivan-voroniuk.git";

export const repositoryLabel =
  "git.kpi.fei.tuke.sk/python/2026/ivan-voroniuk";

export const cv = {
  given: "Ivan",
  family: "Voroniuk",
  revised: "12 / 2026",
  profile:
    "Second-year student of Applied Computer Science at the Technical University of Košice. From 2022, a two-year front-end course at GoITeens: JavaScript, TypeScript, HTML, CSS, React, Next.js, Node.js, HTTP, testing, interface design, and Figma. At university, one year of C and Python, begun in the first year. Built work: an Arduino digital clock, and Reading Simplifier, a full-stack web application.",
  facts: [
    { label: "Program", value: "Applied Computer Science" as Line },
    {
      label: "University",
      value: "Technical University of Košice, second year" as Line,
    },
    {
      label: "Seeking",
      value: {
        slot: "Role you want — internship, junior role, or other",
      } as Line,
    },
    {
      label: "Based",
      value: { slot: "City and country" } as Line,
    },
  ],
  education: [
    {
      when: "Second year",
      school: "Technical University of Košice",
      program: "Applied Computer Science",
      detail:
        "Košice, Slovakia. C and Python for one year, from the first year of study.",
      missing: [
        "Month and year you enrolled",
        "Expected graduation, month and year",
        "Faculty, if you want it named",
      ],
    },
    {
      when: "Two years, from 2022",
      school: "GoITeens",
      program: "Front-end course",
      detail: "Online school.",
      missing: ["Month and year the course started and ended"],
    },
  ],
  skillGroups: [
    {
      label: "Interface",
      since: "2022",
      items: ["HTML", "CSS", "JavaScript", "TypeScript"],
    },
    {
      label: "Application",
      since: "2022",
      items: ["React", "Next.js", "Node.js"],
    },
    {
      label: "Network",
      since: "2022",
      items: ["API / HTTP"],
    },
    {
      label: "Design",
      since: "2022",
      items: ["UX / UI", "Figma"],
    },
    {
      label: "Practice",
      since: "2022",
      items: ["Testing", "GitHub"],
    },
    {
      label: "Systems",
      since: "1 year",
      note: "From the first year at TUKE",
      items: ["C", "Python"],
    },
  ],
  projects: [
    {
      kind: "Hardware",
      name: "Arduino digital clock",
      year: { slot: "Year built" } as Line,
      role: {
        slot: "Your role — solo, coursework, or team",
      } as Line,
      summary: {
        slot: "What the clock displays, and the hardware you used",
      } as Line,
      tools: { slot: "Languages and tools used" } as Line,
      href: repositoryUrl,
      label: repositoryLabel,
    },
    {
      kind: "Full-stack web",
      name: "Reading Simplifier",
      year: { slot: "Year built" } as Line,
      role: {
        slot: "Your role — solo, coursework, or team",
      } as Line,
      summary: {
        slot: "What the app does, who it is for, and the stack — one sentence",
      } as Line,
      tools: { slot: "Languages and tools used" } as Line,
      href: repositoryUrl,
      label: repositoryLabel,
      also: [
        "Repository URL, if this project is not the link above",
        "Live URL, if the app is deployed",
      ],
    },
  ],
  employment: {
    slot: "Employer, role, city, and dates — or “None yet”",
  } satisfies Slot,
  languages: [
    { code: "ukr", name: "Ukrainian", level: "Native", filled: 6, half: false },
    { code: "rus", name: "Russian", level: "C1", filled: 5, half: false },
    { code: "eng", name: "English", level: "B2+", filled: 4, half: true },
    { code: "slk", name: "Slovak", level: "B1", filled: 3, half: false },
  ],
  contact: [
    {
      label: "Email",
      text: "ivoroniuk.work@gmail.com",
      href: "mailto:ivoroniuk.work@gmail.com",
    },
    {
      label: "Telephone",
      text: "+421 952 501 890",
      href: "tel:+421952501890",
    },
    { label: "LinkedIn", slot: "LinkedIn profile URL" },
    { label: "GitHub", slot: "GitHub profile URL" },
    { label: "Web", slot: "Personal site URL, if you have one" },
    {
      label: "Available",
      slot: "When you can start, and hours per week if it matters",
    },
    {
      label: "References",
      slot: "Names and how to reach them, or “Available on request”",
    },
  ],
  sections: [
    { id: "profile", index: "01", label: "Profile" },
    { id: "education", index: "02", label: "Education" },
    { id: "skills", index: "03", label: "Skills" },
    { id: "experience", index: "04", label: "Experience" },
    { id: "languages", index: "05", label: "Languages" },
    { id: "contact", index: "06", label: "Contact" },
  ],
} as const;
