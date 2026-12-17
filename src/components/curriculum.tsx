import { cv, isSlot, type Line } from "@/content/cv";

function SlotText({ slot }: { slot: string }) {
  return <span className="slot">[{slot}]</span>;
}

function LineText({ line }: { line: Line }) {
  if (isSlot(line)) return <SlotText slot={line.slot} />;
  return line;
}

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a className="record" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Marks({ filled, half }: { filled: number; half: boolean }) {
  return (
    <span className="marks" aria-hidden="true">
      {Array.from({ length: 6 }, (_, index) => {
        const state =
          index < filled ? "on" : index === filled && half ? "half" : "off";
        return <span key={index} className={`mark mark-${state}`} />;
      })}
    </span>
  );
}

function SectionHeading({ index, label }: { index: string; label: string }) {
  return (
    <h2 className="section-head">
      <span className="num">{index}</span>
      <span className="label">{label}</span>
    </h2>
  );
}

function MissingList({ items }: { items: readonly string[] }) {
  return (
    <ul className="missing">
      {items.map((item) => (
        <li key={item}>
          <SlotText slot={item} />
        </li>
      ))}
    </ul>
  );
}

export function Curriculum() {
  return (
    <article className="sheet">
      <header className="mast">
        <p className="kicker">
          <span className="num">CV</span>
          <span className="kicker-title">Curriculum vitae</span>
          <time className="revised" dateTime="2026-12">
            {cv.revised}
          </time>
        </p>

        <div className="identity">
          <h1 className="name">
            <span>{cv.given}</span>
            <span>{cv.family}</span>
          </h1>
        </div>

        <dl className="facts">
          {cv.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>
                <LineText line={fact.value} />
              </dd>
            </div>
          ))}
        </dl>
      </header>

      <section className="section" id="profile">
        <SectionHeading index="01" label="Profile" />
        <p className="body prose">{cv.profile}</p>
      </section>

      <section className="section" id="education">
        <SectionHeading index="02" label="Education" />
        <div className="body degrees">
          {cv.education.map((school) => (
            <article key={school.school}>
              <p className="eyebrow">{school.when}</p>
              <h3>{school.school}</h3>
              <p className="program">{school.program}</p>
              <p className="detail">{school.detail}</p>
              <MissingList items={school.missing} />
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="skills">
        <SectionHeading index="03" label="Skills" />
        <div className="body groups">
          {cv.skillGroups.map((group) => (
            <section key={group.label} className="group" aria-label={group.label}>
              <header className="group-head">
                <h3>{group.label}</h3>
                <p>{group.since}</p>
              </header>
              {"note" in group && group.note ? (
                <p className="group-note">{group.note}</p>
              ) : null}
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <section className="section" id="experience">
        <SectionHeading index="04" label="Experience" />
        <div className="body">
          {cv.projects.map((project) => (
            <article key={project.name} className="project">
              <p className="kind">{project.kind}</p>
              <div>
                <h3>{project.name}</h3>
                <p className="project-meta">
                  <LineText line={project.year} />
                  <LineText line={project.role} />
                </p>
                <p className="detail">
                  <LineText line={project.summary} />
                </p>
                <p className="detail">
                  <LineText line={project.tools} />
                </p>
                <p className="detail">
                  <ExternalLink href={project.href}>{project.label}</ExternalLink>
                </p>
                {"also" in project && project.also ? (
                  <MissingList items={project.also} />
                ) : null}
              </div>
            </article>
          ))}

          <article className="project">
            <p className="kind">Employment</p>
            <p className="detail">
              <SlotText slot={cv.employment.slot} />
            </p>
          </article>
        </div>
      </section>

      <section className="section" id="languages">
        <SectionHeading index="05" label="Languages" />
        <div className="body">
          <ul className="langs">
            {cv.languages.map((language) => (
              <li key={language.code} className="lang">
                <span className="lang-code">{language.code}</span>
                <span className="lang-name">{language.name}</span>
                <Marks filled={language.filled} half={language.half} />
                <span className="lang-level">{language.level}</span>
              </li>
            ))}
          </ul>
          <p className="caption">
            Ordered by proficiency. Six squares, A1 to C2. B2+ is four and a half.
            Native is full.
          </p>
        </div>
      </section>

      <section className="section" id="contact">
        <SectionHeading index="06" label="Contact" />
        <dl className="body contact">
          {cv.contact.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>
                {"href" in row ? (
                  <a href={row.href}>{row.text}</a>
                ) : (
                  <SlotText slot={row.slot} />
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="end">
        <nav className="contents" aria-label="Contents">
          {cv.sections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              <span className="num">{section.index}</span>
              {section.label}
            </a>
          ))}
        </nav>
        <p className="colophon">
          <span>
            {cv.given} {cv.family}
          </span>
          <span>Curriculum vitae</span>
          <span>A4</span>
        </p>
      </footer>
    </article>
  );
}
