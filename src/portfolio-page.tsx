import { routePath, sitePath } from "./site-path";
import { useEffect } from "react";
import { DesignHome } from "./design-home";
import { NfiCaseStudy, RedHatCaseStudy } from "./design-case-studies";
import {
  AboutPage,
  ResumePage,
  SecondaryProject,
  NotFound,
} from "./design-about";
import { profile } from "./design-content";
import { ObjectCaseStudy } from "./design-objects";
import "./design-system.css";
import "./design-editorial.css";
const titles: Record<string, [string, string]> = {
  nfi: [
    "Designing an AI-assisted decision system for food scientists",
    "New Food Innovation: Human Factors, AI-assisted workflows, and evidence-based decision support.",
  ],
  "red-hat": [
    "Red Hat OpenShift AI — Making deployments easier to debug",
    "A Tufts capstone with Red Hat: ten discovery interviews, two feedback rounds, and prototypes for diagnostics, YAML review, and editable hardware presets.",
  ],
  "notch-studio": [
    "Notch Studio",
    "Follow a camp shirt from a flat drawing to a sewing pattern and 3D preview in Notch Studio.",
  ],
  headtap: [
    "HeadTap — Music discovery",
    "Designing discovery around listening taste, time, and place.",
  ],
  lacrosse: [
    "Lacrosse head — Physical design",
    "A nylon lacrosse head study with original CAD geometry and a scroll-controlled turntable.",
  ],
  helfrich: [
    "Helfrich Brothers — Manufacturing design",
    "Precision, clear communication, and design for the factory floor.",
  ],
  about: [
    "About Josiah",
    "AI Product Engineer at New Food Innovation, LLM Expert at Frontier Design Group and Tufts Human Factors Engineering graduate.",
  ],
  resume: ["Résumé", profile.title],
  home: [
    profile.title,
    "I build AI-assisted products that connect evidence, explain decisions, and keep people in control. Selected work by Josiah deGrasse.",
  ],
  missing: [
    "Page not found",
    "Return to Josiah deGrasse’s selected design work.",
  ],
};
export function PortfolioPage() {
  const path = routePath(window.location.pathname);
  const project = path.match(/^\/(?:work|portfolio\/projects)\/([^/]+)$/)?.[1];
  const home = ["/", "/portfolio", "/portfolio/case-studies", "/work"].includes(
    path,
  );
  const about = path === "/about" || path === "/portfolio/about";
  const resume = path === "/resume";
  const key =
    project && titles[project]
      ? project
      : home
        ? "home"
        : about
          ? "about"
          : resume
            ? "resume"
            : "missing";
  useEffect(() => {
    const [title, description] = titles[key];
    document.title =
      key === "home"
        ? `Josiah deGrasse — ${title}`
        : `${title} — Josiah deGrasse`;
    const canonical =
      profile.origin +
      sitePath(
        key === "home"
          ? "/"
          : project && titles[project]
            ? `/work/${project}`
            : key === "missing"
              ? path
              : `/${key}`,
      );
    const setMeta = (attribute: string, name: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(
        `meta[${attribute}="${name}"]`,
      );
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attribute, name);
        document.head.appendChild(el);
      }
      el.content = content;
    };
    setMeta("name", "description", description);
    setMeta("property", "og:title", document.title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonical);
    setMeta("name", "twitter:title", document.title);
    setMeta("name", "twitter:description", description);
    const image =
      key === "notch-studio" ? "/images/notch-studio/Split.jpg" : key === "nfi"
        ? "/images/nfi/nfi-signin-supplied.png"
        : key === "red-hat"
          ? "/images/red-hat/capstone-diagnostics.png"
          : key === "lacrosse"
            ? "/images/lacrosse/lacrosse-head-cad.webp"
            : key === "about"
              ? "/images/lacrosse/lacrosse-action.webp"
              : key === "home"
                ? "/images/portfolio-preview.png"
                : null;
    for (const [attr, name] of [
      ["property", "og:image"],
      ["name", "twitter:image"],
    ]) {
      if (image) setMeta(attr, name, profile.origin + sitePath(image));
      else document.querySelector(`meta[${attr}="${name}"]`)?.remove();
    }
    setMeta("name", "twitter:card", image ? "summary_large_image" : "summary");
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", canonical);
    if (key === "missing") setMeta("name", "robots", "noindex,follow");
  }, [key, path, project]);
  if (project === "nfi") return <NfiCaseStudy />;
  if (project === "red-hat") return <RedHatCaseStudy />;
  if (project === "lacrosse") return <ObjectCaseStudy />;
  if (project && ["headtap", "helfrich", "notch-studio"].includes(project))
    return <SecondaryProject id={project} />;
  if (home) return <DesignHome />;
  if (about) return <AboutPage />;
  if (resume) return <ResumePage />;
  return <NotFound />;
}
