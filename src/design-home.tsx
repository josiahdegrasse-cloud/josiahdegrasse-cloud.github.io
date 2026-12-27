import { sitePath } from "./site-path";
import { Layout, ArrowUpRight } from "./design-components";
import { selectedWork, secondaryWork, redHatProject } from "./design-content";
import { ObjectGallery } from "./design-objects";
import { HeadTapCover } from "./headtap-cover";
import "./home.css";
import { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, LayoutGrid, List } from "lucide-react";

const covers: Record<string, string> = {
  nfi: "/images/nfi/nfi-overview-desktop.webp",
  "red-hat": redHatProject.cover,
  "notch-studio": "/images/notch-studio/Split.jpg",
  headtap: "/images/headtap/headtap-discovery.jpg",
};

function ProjectStack() {
  const [index, setIndex] = useState(0);
  const count = selectedWork.length;
  const active = selectedWork[index];
  const href = sitePath(`/work/${active.id}`);
  const step = (by: number) => setIndex(i => (i + by + count) % count);
  return (
    <div role="group" aria-label="Featured projects">
      <a className="folio-stack" href={href} aria-label={`Open ${active.title}`}>
        {selectedWork.map((project, i) => (
          <img key={project.id} src={sitePath(covers[project.id])} alt=""
            data-layer={(i - index + count) % count} />
        ))}
      </a>
      <div className="folio-controls">
        <a href={href} aria-live="polite" aria-atomic="true">
          <span>{active.number} / {String(count).padStart(2, "0")}</span>
          {active.title} <ArrowUpRight size={17} aria-hidden="true" />
        </a>
        <button aria-label="Previous project" onClick={() => step(-1)}><ArrowLeft size={20} /></button>
        <button aria-label="Next project" onClick={() => step(1)}><ArrowRight size={20} /></button>
      </div>
    </div>
  );
}

export function DesignHome() {
  const [list, setList] = useState(true);
  return (
    <Layout>
      <div className="container portfolio-home">
        <section className="home-intro" aria-labelledby="home-title">
          <div>
            <h1 id="home-title">Human factors<br /><em>meets AI.</em></h1>
            <p className="intro-bio">I’m Josiah. I build research tools at New Food Innovation and test language model safety at Frontier Design Group.</p>
            <a className="work-jump" href="#work">Selected work <ArrowDown size={18} /></a>
          </div>
          <ProjectStack />
        </section>
        <section
          id="work"
          className={list ? "featured-work is-list" : "featured-work"}
          aria-labelledby="selected-heading"
        >
          <div className="work-heading">
            <h2 id="selected-heading">Selected work</h2>
            <div className="view-choice" role="group" aria-label="Project layout">
              <button aria-pressed={!list} onClick={()=>setList(false)}><LayoutGrid size={17}/>Gallery</button>
              <button aria-pressed={list} onClick={()=>setList(true)}><List size={18}/>List</button>
            </div>
          </div>
          {selectedWork.map((project) => (
            <article
              className={`work-card work-card-${project.id}`}
              key={project.id}
            >
              <a aria-label={`${project.id === "notch-studio" ? "Explore features" : "View project"} · ${project.title}`} className="project-link" href={sitePath(`/work/${project.id}`)}>
              <div className="work-card-visual">
                {project.id === "headtap" ? (
                  <HeadTapCover />
                ) : project.id === "notch-studio" ? (
                  <div className="notch-cover">
                    <img src={sitePath(covers[project.id])} alt={project.alt} width={1440} height={960} />
                  </div>
                ) : project.image ? (
                  <div className="nfi-project-stage">
                    <div className="project-screen-pair">
                      <img
                        className="project-screen-primary"
                        src={sitePath(project.image)}
                        alt={project.alt}
                        width={2630}
                        height={1550}
                        loading="eager"
                        decoding="async"
                      />
                      <img
                        className="project-screen-detail"
                        src={sitePath("/images/nfi/nfi-spider-fresh.jpg")}
                        alt="A second NFI screen showing the baseline sample’s sensory radar chart and intensity ratings."
                        width={1280}
                        height={720}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="redhat-project-stage">
                    <img
                      src={sitePath(redHatProject.cover)}
                      alt="The team’s OpenShift AI prototype explaining an out-of-memory deployment failure through a diagnostic checklist."
                      width={1280}
                      height={720}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}
              </div>
              <div className="project-info">
                <p className="project-meta">{project.category} · {project.year}</p>
                <h3>{project.title}</h3>
                <p>{project.id === "nfi" ? "A sensory research platform deployed to two clients and a university partner." :
                  project.id === "red-hat" ? "Ten interviews informed a prototype for diagnosing failed AI deployments." :
                  project.id === "notch-studio" ? project.description :
                  "A concert finder that shows how each recommendation connects to your music taste."}</p>
              </div>
              <span className="project-action">{project.id === "notch-studio" ? "Explore features" : "View project"}</span>
              </a>
            </article>
          ))}
        </section>
        <ObjectGallery />
        <section className="more-work" aria-labelledby="more-heading">
          <div className="work-heading">
            <h2 id="more-heading">More work</h2>
            <span className="folio">Digital & physical</span>
          </div>
          {secondaryWork
            .filter((p) => !["lacrosse", "headtap"].includes(p.id))
            .map((p, i) => (
              <a
                className="more-work-row"
                href={sitePath(`/work/${p.id}`)}
                key={p.id}
              >
                <span className="folio">0{i + selectedWork.length + 1}</span>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <ArrowUpRight size={22} />
              </a>
            ))}
        </section>
        <section className="home-about" aria-labelledby="about-heading">
          <a
            className="home-about-photo"
            href={sitePath("/about")}
            aria-label="About Josiah"
          >
            <img
              src={sitePath("/images/lacrosse/lacrosse-action.webp")}
              alt="Josiah playing lacrosse for Tufts."
              width={1600}
              height={882}
              loading="lazy"
              decoding="async"
            />
          </a>
          <div>
            <h2 id="about-heading">About me</h2>
            <p>
              I studied Human Factors Engineering at Tufts, played lacrosse through three national championships, and now coach.
            </p>
            <p>
              I also sew, bake sourdough, and play backgammon.
            </p>
            <a className="text-link" href={sitePath("/about")}>
              More about me <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </div>
    </Layout>
  );
}
