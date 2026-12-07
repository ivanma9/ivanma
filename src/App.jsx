import { useEffect, useState } from "react";
import { projects, more, earlier, experience, education, skills, links } from "./data.js";
import { showpiece, architecture } from "./architecture.js";
import Exploded from "./Exploded.jsx";
import portrait from "./assets/portrait.jpg";

const sections = [
  ["work", "Work"],
  ["experience", "Experience"],
  ["about", "About"],
  ["contact", "Contact"],
];

// A highlighted phrase in the hero; its tag names the project it links to.
const Mark = ({ to, tag, i, children }) => (
  <a className="mark" href={`#${to}`} style={{ "--i": i }} aria-describedby={`tag-${to}`}>
    <span className="mark-tag" id={`tag-${to}`} aria-hidden="true">{tag}</span>
    {children}
  </a>
);

const Ext = ({ href, children }) => (
  <a className="link" href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

// One timeline row; roles with `points` expand to show them.
const Role = ({ x, i, open, onToggle }) => (
  <li data-reveal className={open ? "open" : undefined}>
    <span className="when">
      {x.when}
      <span className="place">{x.place}</span>
    </span>
    <div>
      <h3>{x.role}, {x.org}</h3>
      <p>{x.note}</p>
      {x.points && (
        <>
          <button
            className="role-toggle"
            aria-expanded={open}
            aria-controls={`role-${i}`}
            aria-label={`${open ? "Hide" : "Show"} details for ${x.org}`}
            onClick={onToggle}
          >
            {open ? "Hide details" : "Show details"}
          </button>
          <div className="points" id={`role-${i}`}>
            <ul>
              {x.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </div>
        </>
      )}
    </div>
  </li>
);

// "AWS (Lambda, S3)" stays one term: split on commas that aren't inside parentheses
const terms = (s) => s.split(/,\s*(?![^()]*\))/);

function useScrollEffects(setActive) {
  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("in");
          reveal.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

    // the section crossing the middle of the viewport is the current one
    const spy = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id || null);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main > section").forEach((s) => spy.observe(s));

    return () => {
      reveal.disconnect();
      spy.disconnect();
    };
  }, [setActive]);
}

export default function App() {
  const [active, setActive] = useState(null);
  const [openRoles, setOpenRoles] = useState(() => new Set([0, 1])); // most recent two start open
  const toggleRole = (i) =>
    setOpenRoles((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  const [openBuilds, setOpenBuilds] = useState(() => new Set());
  const toggleBuild = (id) =>
    setOpenBuilds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  useScrollEffects(setActive);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="bar">
        <div className="bar-in">
          <a className="name" href="#top">Ivan Ma</a>
          <nav aria-label="Sections">
            {sections.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
                {label}
              </a>
            ))}
            <a href="./stats.html">Stats</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <div className="rings" aria-hidden="true" />
          <h1>
            I build AI tools that read{" "}
            <Mark to="freight" tag="Freight portal" i={0}>freight invoices</Mark>,{" "}
            <Mark to="labels" tag="Label verifier" i={1}>liquor labels</Mark> and{" "}
            <Mark to="legacylens" tag="LegacyLens" i={2}>a&nbsp;million lines of FORTRAN</Mark>,
            then show you where every answer came from.
          </h1>
          <p className="lede">
            AI engineer in Irvine, California. Gauntlet AI fellow in 2026, previously a software
            engineer at Intelizen, founder of Step AI, and an intern at Amazon and Roku.
          </p>
          <p className="actions">
            <a className="button" href={`mailto:${links.email}`}>Email me</a>
            <Ext href={links.github}>GitHub</Ext>
            <Ext href={links.linkedin}>LinkedIn</Ext>
          </p>
        </section>

        <section className="section anatomy" aria-labelledby="anatomy-h">
          <h2 id="anatomy-h" data-reveal>How an answer gets made</h2>
          <p className="intro">
            The freight portal, the label verifier and LegacyLens read different things, but each
            answer passes through the same five layers.
          </p>
          <div data-reveal>
            <Exploded layers={showpiece} size="lg" label="Layers of an answer, top to bottom" />
          </div>
        </section>

        <section id="work" className="section" aria-labelledby="work-h">
          <h2 id="work-h" data-reveal>Selected work</h2>
          <ul className="projects">
            {projects.map((p) => (
              <li key={p.id} id={p.id} className="project" data-reveal>
                <div className="project-head">
                  <h3>{p.name}</h3>
                  <p className="tagline">{p.tagline}</p>
                </div>
                <div className="project-body">
                  <p>{p.body}</p>
                  <p className="stack">{p.stack}</p>
                  {(p.live || p.code || p.extra) && (
                    <p className="project-links">
                      {p.live && <Ext href={p.live}>Open live demo</Ext>}
                      {p.code && <Ext href={p.code}>Read the code</Ext>}
                      {p.extra && <Ext href={p.extra.href}>{p.extra.label}</Ext>}
                    </p>
                  )}
                  {architecture[p.id] && (
                    <>
                      <button
                        className="build-toggle"
                        aria-expanded={openBuilds.has(p.id)}
                        aria-controls={`build-${p.id}`}
                        aria-label={`${openBuilds.has(p.id) ? "Hide" : "See"} how ${p.name} is built`}
                        onClick={() => toggleBuild(p.id)}
                      >
                        {openBuilds.has(p.id) ? "Hide how it's built" : "See how it's built"}
                      </button>
                      <div id={`build-${p.id}`} className={`build${openBuilds.has(p.id) ? " open" : ""}`}>
                        <div className="build-in">
                          <Exploded
                            layers={architecture[p.id]}
                            size="sm"
                            open={openBuilds.has(p.id)}
                            label={`${p.name} layers, top to bottom`}
                          />
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <h2 className="sub" data-reveal>More projects</h2>
          <ul className="more-list">
            {more.map((p) => (
              <li key={p.name} data-reveal>
                <h3><span className="glyph" aria-hidden="true">✦</span>{p.name}</h3>
                <div>
                  <p>{p.body}</p>
                  <p className="stack">{p.stack}</p>
                </div>
                <p className="project-links">
                  {p.links.map((l) => <Ext key={l.href} href={l.href}>{l.label}</Ext>)}
                </p>
              </li>
            ))}
          </ul>

          <h2 className="sub" data-reveal>Earlier, at UCLA</h2>
          <div className="earlier">
            {earlier.map((p, i) => (
              <figure key={p.name} data-reveal style={{ "--d": i }}>
                <div className="shot">
                  <img src={p.image} alt={p.alt} loading="lazy" />
                </div>
                <figcaption>
                  <h3>{p.name}</h3>
                  <p>{p.body}</p>
                  <p className="stack">{p.stack}</p>
                  {p.code && <Ext href={p.code}>Read the code</Ext>}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="experience" className="section" aria-labelledby="exp-h">
          <h2 id="exp-h" data-reveal>Experience</h2>
          <ol className="timeline">
            {experience.map((x, i) => (
              <Role key={x.org + x.when} x={x} i={i} open={openRoles.has(i)} onToggle={() => toggleRole(i)} />
            ))}
            <Role x={education} i={experience.length} />
          </ol>
        </section>

        <section id="about" className="section about" aria-labelledby="about-h">
          <img
            className="portrait"
            src={portrait}
            alt="Ivan at his UCLA graduation, smiling in a blue and gold stole."
            loading="lazy"
            data-reveal
          />
          <div>
            <h2 id="about-h" data-reveal>About</h2>
            <p className="prose">
              I like the part of AI work where the output has to hold up: an ops team
              checking freight paperwork, an engineer about to change decades-old
              FORTRAN, a ten-year-old learning what a multiple is. So I build things that
              show their sources and get tested against eval sets before anyone relies on
              them.
            </p>
            <p className="prose">
              I speak English, Spanish, Mandarin and Japanese, and I spent two years
              teaching robotics to kids.
            </p>
            <dl className="skills">
              {skills.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>
                    {terms(v).map((t) => (
                      <span key={t} className="term">{t}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="contact" className="section contact" aria-labelledby="contact-h">
          <h2 id="contact-h" data-reveal>My inbox is open. Write if you want to work together, or just to say hi.</h2>
          <a className="email" href={`mailto:${links.email}`} data-reveal>{links.email}</a>
        </section>
      </main>

      <footer className="foot">
        <span>© {new Date().getFullYear()} Ivan Ma</span>
        <span className="foot-links">
          <Ext href={links.github}>GitHub</Ext>
          <Ext href={links.linkedin}>LinkedIn</Ext>
        </span>
      </footer>
    </>
  );
}
