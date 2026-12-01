import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, FolderGit2 } from "lucide-react";
import { projects } from "../../data/resume";
import { Badge } from "../ui/Badge";
import { SectionTitle } from "../ui/SectionTitle";

function ProjectCard({ project, i }: { project: (typeof projects)[0]; i: number }) {
  return (
    <article className="shrink-0 w-[min(85vw,560px)] flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 snap-start">
      <div className="p-7 md:p-10 flex flex-col flex-1">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} · {project.context} · {project.period}
        </p>
        <h3 className="mt-4 text-4xl md:text-5xl font-bold text-zinc-100 leading-none">{project.name}</h3>
        <ul className="mt-6 space-y-2 flex-1">
          {project.bullets.map((bullet, bi) => (
            <li key={bi} className="flex gap-2 text-zinc-400 text-sm leading-relaxed">
              <span className="text-emerald-400 shrink-0 mt-0.5">▹</span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-1.5 pt-5 mt-6 border-t border-zinc-800">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
          {project.link && (
            <a
              href={project.link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-emerald-400 hover:underline"
            >
              {project.link.label} <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

// Lines the track up with the 64rem content column while letting cards run to the screen edge.
const gutter = "px-6 md:px-[max(1.5rem,calc((100vw_-_64rem)/2_+_1.5rem))]";

export function Projects() {
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const progress = max > 0 ? track.scrollLeft / max : 1;
      if (barRef.current) barRef.current.style.transform = `scaleX(${Math.max(0.05, progress)})`;
      setAtStart(track.scrollLeft < 4);
      setAtEnd(track.scrollLeft > max - 4);
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.querySelector("article");
    if (!track || !card) return;
    track.scrollBy({ left: dir * (card.getBoundingClientRect().width + 24), behavior: "smooth" });
  };

  const arrow = "w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-300 hover:border-emerald-400 hover:text-emerald-400 transition-colors disabled:opacity-30 disabled:pointer-events-none";

  return (
    <section id="projects" className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <SectionTitle>
          <FolderGit2 size={24} className="text-emerald-400" />
          Projects
        </SectionTitle>
      </div>
      <div
        ref={trackRef}
        className={`flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${gutter} md:scroll-px-[max(1.5rem,calc((100vw_-_64rem)/2_+_1.5rem))] scroll-px-6`}
      >
        {projects.map((p, i) => (
          <ProjectCard key={p.name} project={p} i={i} />
        ))}
      </div>
      <div className="max-w-5xl mx-auto px-6 mt-8 flex items-center gap-4">
        <div className="flex-1 h-px bg-zinc-800">
          <div ref={barRef} className="h-full bg-emerald-400 origin-left transition-transform" style={{ transform: "scaleX(0.05)" }} />
        </div>
        <button aria-label="Previous project" className={arrow} disabled={atStart} onClick={() => step(-1)}>
          <ChevronLeft size={20} />
        </button>
        <button aria-label="Next project" className={arrow} disabled={atEnd} onClick={() => step(1)}>
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}
