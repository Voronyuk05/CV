import { Curriculum } from "@/components/curriculum";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ivan Voroniuk",
  email: "mailto:ivoroniuk.work@gmail.com",
  telephone: "+421952501890",
  knowsLanguage: ["Ukrainian", "Russian", "English", "Slovak"],
  knowsAbout: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "C",
  ],
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Technical University of Košice",
    address: "Košice, Slovakia",
  },
};

export default function Page() {
  return (
    <main id="content" tabIndex={-1}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Curriculum />
    </main>
  );
}
