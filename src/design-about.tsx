import { useState } from "react";
import { sitePath } from "./site-path";
import {
  Layout,
  ArrowUpRight,
  ArrowLeft,
  CaseSection,
  ImageFigure,
  Metadata,
} from "./design-components";
import { profile } from "./design-content";
import resume from "./resume-content.json";

export function AboutPage() {
  return (
    <Layout page="about">
      <div className="container">
        <header className="about-hero">
          <p className="eyebrow">Josiah deGrasse</p>
          <h1>About me.</h1>
          <div className="about-intro">
            <p>
              {resume.summary}
            </p>
            <p>
              My work includes research tools for food scientists, AI deployment
              workflows with Red Hat, HeadTap for concert discovery, and <a className="text-link" href={sitePath("/work/notch-studio")}>Notch Studio</a> for sewing patterns.
            </p>
          </div>
        </header>
        <section className="about-background">
          <p className="eyebrow">Background</p>
          <div>
            <div>
              <span>01 / Tufts University</span>
              <h2>Human Factors Engineering</h2>
              <p>
                Research, task analysis, usability testing, and product design.
                My Red Hat capstone explored how AI practitioners work with
                complex tools.
              </p>
            </div>
            <div>
              <span>02 / New Food Innovation</span>
              <h2>AI Product Engineer</h2>
              <p>
                I build research and decision workflows for food scientists,
                working across product design, AI-assisted implementation, and
                testing.
              </p>
            </div>
            <div>
              <span>03 / Frontier Design Group</span>
              <h2>LLM Expert · AI Red Teaming</h2>
              <p>
                I work with domain specialists to turn safety requirements into multi-turn tests and automated checks for language models.
              </p>
            </div>
          </div>
        </section>
        <section className="personal-section">
          <figure>
            <img
              src={sitePath("/images/lacrosse/lacrosse-action.webp")}
              width="1600"
              height="882"
              alt="Josiah playing lacrosse for Tufts."
              loading="lazy"
              decoding="async"
            />
            <figcaption>On the field with Tufts lacrosse.</figcaption>
          </figure>
          <div>
            <h2>Outside work</h2>
            <p>
              {resume.community}
            </p>
            <p>
              {resume.interests}
            </p>
            <a className="text-link" href={sitePath("/work/lacrosse")}>
              Lacrosse head project <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </div>
    </Layout>
  );
}

const experiments: Record<
  string,
  {
    title: string;
    subtitle: string;
    category: string;
    role: string;
    date: string;
    sections: { title: string; body: string }[];
    image?: string;
    alt?: string;
    caption?: string;
  }
> = {
  "notch-studio": {
    title: "Notch Studio",
    subtitle: "From sketch to sewing pattern.",
    category: "Garment design software",
    role: "Product design & development",
    date: "In progress",
    sections: [
      {
        title: "What changes when I drop a shoulder?",
        body: "I sew, and one of the hardest things to judge from a drawing is how an edit will affect the pieces I cut. I’m building Notch Studio so I can start with a garment, adjust its shape and inspect the pattern before committing fabric.",
      },
      {
        title: "Two adjustments, one shirt.",
        body: "For this camp shirt I dropped the shoulder 2 cm and added 4 cm around the armhole. The armhole went from 41.04 to 45.04 cm, while the sleeve opening stayed at 37.33 cm. Keeping those controls separate lets me change the fit at the shoulder without widening the end of the sleeve.",
      },
      {
        title: "What the preview can tell me.",
        body: "The flat drawing shows the silhouette. The pattern shows where the seams meet. The mannequin gives me a first look at how the shirt hangs. I’d still sew a test garment and check the wearer’s range of motion before cutting the final fabric.",
      },
    ],
  },
  headtap: {
    title: "HeadTap",
    subtitle: "The next show starts with what you already love.",
    category: "Music discovery",
    role: "Founder / Product Design",
    date: "2025",
    image: "/images/headtap/headtap-landing-supplied.png",
    alt: "HeadTap’s landing page with Spotify connection and demo-mode entry points.",
    caption:
      "HeadTap landing-page screenshot supplied by Josiah. The supporting app view uses sample music and events.",
    sections: [
      {
        title: "Good shows were getting lost in the noise.",
        body: "While living in Madrid, I noticed how difficult it was to discover live music beyond artists people already followed. Venue calendars were fragmented, and recommendations often ignored where someone actually was.",
      },
      {
        title: "Design around taste, time, and place.",
        body: "As founder and product designer, I shaped the path from understanding a listener’s taste to choosing a show. Music profiles organize artists, genres, and musical traits. Concert cards explain the match and show venue, date, and price; saving and artist feedback help people build a shortlist and express what interests them.",
      },
      {
        title: "A working flow, with clear boundaries.",
        body: "The working demo uses sample listening history and concert listings. It lets someone move from their music profile to a practical concert shortlist without treating sample events as live availability. The next step is validating recommendation quality with real listeners and live event data.",
      },
    ],
  },
  lacrosse: {
    title: "Made for the field",
    subtitle: "A maker’s perspective, shaped by years of playing.",
    category: "Physical design / Lacrosse",
    role: "Designer / Student-athlete",
    date: "Selected personal work",
    image: "/images/lacrosse/lacrosse-head-cad.webp",
    alt: "A CAD view of a lacrosse head from the original portfolio assets.",
    caption:
      "Lacrosse head CAD study, preserved from the original portfolio. Fabrication and testing documentation are still to be added.",
    sections: [
      {
        title: "Start with a feel for the thing.",
        body: "Playing lacrosse gives me a direct relationship with equipment: how it sits in the hand, how it moves, and what happens when it meets real use. This CAD study brings that curiosity into physical form.",
      },
      {
        title: "The team is a system, too.",
        body: "At Tufts, I contributed to three consecutive NCAA Division III national championships while balancing training, travel, and academics. I also founded a weekly team newspaper and helped create peer-support pathways.",
      },
      {
        title: "Make room for the next person.",
        body: "I coach youth athletes in Ridgefield and with Bronx Lacrosse, and fundraise for HEADstrong. The work is about communication, consistency, and making it easier for other people to take part.",
      },
    ],
  },
  helfrich: {
    title: "Helfrich Brothers",
    subtitle: "Precision that works on the factory floor.",
    category: "Manufacturing / Systems thinking",
    role: "Mechanical Engineer",
    date: "June — August 2024",
    sections: [
      {
        title: "A drawing has to survive real use.",
        body: "Industrial boiler work made the consequences of ambiguity clear. Drawings, specifications, and process notes had to communicate correctly to people with different responsibilities and little time for interpretation.",
      },
      {
        title: "Design the work, not just the part.",
        body: "I designed production fixtures for robotic welders and CNC machinery. The documented throughput changed from three boiler heads per three-hour run to eight per 45 minutes.",
      },
      {
        title: "Shared understanding is part of the output.",
        body: "I modeled more than 1,000 SolidWorks components and digital twins to support shop-floor decisions, documentation, and fabrication. The lesson I bring to digital products is simple: a precise system still needs to be understandable to the person using it.",
      },
    ],
  },
};
function ShirtComparison() {
  const [mode, setMode] = useState("Split");
  const [edited, setEdited] = useState(false);
  return (
    <div className="shirt-study">
      <div className="shirt-controls">
        <div role="group" aria-label="Garment view">
          {["Flat", "Pattern", "Split"].map(view =>
            <button key={view} aria-pressed={mode === view} onClick={() => setMode(view)}>
              {view === "Split" ? "3D + pattern" : view}
            </button>
          )}
        </div>
        <div role="group" aria-label="Shirt cut">
          <button aria-pressed={!edited} onClick={() => setEdited(false)}>Original</button>
          <button aria-pressed={edited} onClick={() => setEdited(true)}>Dropped shoulder</button>
        </div>
      </div>
      <ImageFigure
        src={sitePath(`/images/notch-studio/${edited ? "drop" : ""}${mode}.jpg`)}
        width={1440} height={960} priority
        alt={`${edited ? "Dropped-shoulder" : "Original"} camp shirt, ${mode === "Split" ? "3D mannequin beside five pattern pieces" : mode === "Flat" ? "front and back drawings" : "five pattern pieces with seam lines"}`}
        caption={<span aria-live="polite">Notch Studio screenshot · {edited ? "2 cm shoulder drop · 45.04 cm armhole" : "Original shoulder · 41.04 cm armhole"}</span>}
      />
    </div>
  );
}

export function SecondaryProject({ id }: { id: string }) {
  const p = experiments[id];
  if (!p) return <NotFound />;
  return (
    <Layout>
      <article className="container secondary-case">
        <a className="back-link" href={sitePath("/#work")}>
          <ArrowLeft size={16} /> All work
        </a>
        <header className="case-hero">
          <p className="eyebrow">
            {id === "headtap" || id === "notch-studio" ? "Selected work" : "Other things I’ve made"} /{" "}
            {p.category}
          </p>
          <h1>
            {p.title}
            <br /> <em>{p.subtitle}</em>
          </h1>
          <Metadata
            items={[
              ["Role", p.role],
              ["When", p.date],
            ]}
          />
        </header>
        {id === "notch-studio" && <ShirtComparison />}
        {p.image && (
          <ImageFigure
            src={sitePath(p.image)}
            alt={p.alt!}
            caption={p.caption!}
            width={id === "headtap" ? 2630 : 1154}
            height={id === "headtap" ? 1550 : 982}
            priority
          />
        )}
        {p.sections.map((s, i) => (
          <CaseSection
            key={s.title}
            id={`story-${i}`}
            number={`0${i + 1}`}
            label={id === "notch-studio" ? ["The problem", "Pattern edit", "Fit check"][i] : ["Context", "The work", "What stayed with me"][i]}
            title={s.title}
          >
            <p>{s.body}</p>
            {id === "notch-studio" && i === 0 && (
              <ImageFigure src={sitePath("/images/notch-studio/library.jpg")}
                width={1440} height={960}
                alt="Notch Studio pattern library with illustrated jeans, jackets and coats."
                caption="The library includes 27 starting patterns. I can filter by garment type or search by name." />
            )}
            {id === "headtap" && i === 1 && (
              <ImageFigure
                src={sitePath("/images/headtap/headtap-recommendations-fresh.jpg")}
                alt="HeadTap’s current concert shortlist with match explanations, a fictional discovery, prices, and save controls."
                caption="Fresh capture of the working app · Sample music and events, including a labeled fictional artist."
                width={1440}
                height={1000}
              />
            )}
          </CaseSection>
        ))}
        <a className="text-link secondary-back" href={sitePath("/#work")}>
          Back to selected work <ArrowUpRight size={18} />
        </a>
      </article>
    </Layout>
  );
}
export function ResumePage() {
  return (
    <Layout page="resume">
      <div className="container resume-page">
        <header>
          <div>
            <p className="eyebrow">Résumé / May 2026 graduate</p>
            <h1>{resume.name}</h1>
            <h2>{resume.title}</h2>
          </div>
          <a
            className="text-link"
            href={sitePath("/josiah-degrasse-design-resume.pdf")}
            download="Josiah deGrasse Resume AI.pdf"
          >
            Download PDF <ArrowUpRight size={18} />
          </a>
        </header>
        <p className="resume-summary">{resume.summary}</p>
        <div className="resume-contact">
          <a href={sitePath(`mailto:${profile.email}`)}>{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight size={14} />
          </a>
        </div>
        <section className="resume-section">
          <h2>Experience</h2>
          <div>
            {resume.experience.map((e) => (
              <article key={e.organization}>
                <div className="resume-entry-title">
                  <h3>{e.organization}</h3>
                  <span>{e.dates}</span>
                </div>
                <h4>{e.role}</h4>
                {e.context && <p className="resume-context">{e.context}</p>}
                <ul>
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
        <section className="resume-section">
          <h2>Education</h2>
          <div>
            <h3>{resume.education.school}</h3>
            <p>
              {resume.education.degree} · {resume.education.date}
            </p>
          </div>
        </section>
        <section className="resume-section">
          <h2>Practice</h2>
          <div>
            {resume.skills.map((s) => (
              <div className="resume-skill" key={s.label}>
                <h3>{s.label}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="resume-section">
          <h2>Beyond work</h2>
          <div>
            <p>{resume.community}</p>
            <p className="resume-interests">{resume.interests}</p>
          </div>
        </section>
      </div>
    </Layout>
  );
}
export function NotFound() {
  return (
    <Layout page="">
      <div className="container not-found">
        <p className="eyebrow">404 / Page not found</p>
        <h1>A small detour.</h1>
        <p>
          This page isn’t part of the portfolio. The selected work is a good
          place to start.
        </p>
        <a className="text-link" href={sitePath("/")}>
          Back to the portfolio <ArrowUpRight size={18} />
        </a>
      </div>
    </Layout>
  );
}
