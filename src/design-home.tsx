import { sitePath } from "./site-path";
import { Layout, ArrowUpRight } from "./design-components";
import { selectedWork, secondaryWork, redHatProject } from "./design-content";
import { ObjectGallery } from "./design-objects";
import { HeadTapCover } from "./headtap-cover";
import "./home.css";
import { useState } from "react";
import { LayoutGrid, List } from "lucide-react";

export function DesignHome() {
  const [list, setList] = useState(false);
  return (
    <Layout>
      <div className="container portfolio-home">
        <section className="home-intro" aria-labelledby="home-title">
          <div>
            <p className="eyebrow">AI engineering &amp; human factors</p>
            <h1 id="home-title">I design &amp; build<br/><em>AI products.</em></h1>
            <p className="intro-bio">I’m Josiah. I build research tools at New Food Innovation and test language model safety at Frontier Design Group.</p>
            <div className="intro-actions">
              <a href="#work">Explore work</a>
              <a href="#objects-heading">Physical design</a>
            </div>
          </div>
          <a className="draft" href={sitePath("/work/lacrosse")} aria-label="Explore the lacrosse head CAD project">
            <img src={sitePath("/images/objects/lacrosse-source.png")} width="640" height="480" alt="SolidWorks model of a lacrosse head"/>
            <span>SolidWorks study</span><span>Lacrosse head</span>
          </a>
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
              <a aria-label={`View project · ${project.title}`} className="project-link" href={sitePath(`/work/${project.id}`)}>
              <div className="work-card-visual">
                {project.id === "headtap" ? (
                  <HeadTapCover />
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
                  "A concert finder that shows how each recommendation connects to your music taste."}</p>
              </div>
              <span className="project-action">View project</span>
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
                <span className="folio">0{i + 4}</span>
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
