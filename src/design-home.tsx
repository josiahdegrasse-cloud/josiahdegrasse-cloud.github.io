import { sitePath } from "./site-path";
import { Layout, ArrowUpRight } from "./design-components";
import { selectedWork, secondaryWork, redHatProject } from "./design-content";
import { ObjectGallery } from "./design-objects";
import { HeadTapCover } from "./headtap-cover";
import "./home.css";
import { useState } from "react";
import { LayoutGrid, List } from "lucide-react";

// A static loft of elliptical sections around a three-lobed curve.
function LoopStudy() {
  const rings = Array.from({ length: 128 }, (_, i) => {
    const t = i * Math.PI / 64;
    const radius = 119 + 41 * Math.cos(3*t);
    const x = 248 + radius * Math.cos(2*t);
    const y = 210 + radius * Math.sin(2*t);
    const depth = Math.sin(3*t);
    return {x, y, depth, angle: 2*t*180/Math.PI + 35*Math.cos(3*t)};
  });
  return <svg className="loop-study" viewBox="0 0 520 430" aria-hidden="true">
    <g transform="translate(12 0) rotate(-18 248 210)" stroke="#cd490e" strokeWidth="1.6">
      {rings.sort((a,b)=>a.depth-b.depth).map(({x,y,depth,angle},i) =>
        <ellipse key={i} cx={x} cy={y} rx={61+depth*6} ry={24+13*Math.cos(angle*Math.PI/60)}
          transform={`rotate(${angle} ${x} ${y})`} fill="#ffecd7" fillOpacity=".21" />)}
    </g>
  </svg>;
}

export function DesignHome() {
  const [list, setList] = useState(false);
  return (
    <Layout>
      <div className="container portfolio-home">
        <section className="home-intro" aria-labelledby="home-title">
          <div>
            <p className="eyebrow">AI engineering &amp; human factors</p>
            <h1 id="home-title">I design &amp; build<br/><em>AI products.</em></h1>
            <p className="intro-bio">I’m Josiah, a Tufts Human Factors graduate building research tools for food scientists at New Food Innovation.</p>
            <div className="intro-actions">
              <a href="#work">Explore work</a>
              <a href="#objects-heading">Physical design</a>
            </div>
          </div>
          <LoopStudy />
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
                <p>{project.id === "nfi" ? "Helping food scientists compare prototypes and trace decisions back to sensory data." :
                  project.id === "red-hat" ? "A team prototype for diagnosing failed AI deployments and reviewing fixes in OpenShift." :
                  "A concert discovery app that explains why a show fits your listening habits."}</p>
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
              I build AI products at New Food Innovation. I studied Human
              Factors Engineering at Tufts, played lacrosse, and now coach.
            </p>
            <p>
              Outside work: coffee, lacrosse, sewing, surfing/snowboarding, and
              cheese.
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
