import { motion } from "framer-motion";
import { Section } from "./Section";
import { ExternalLink, Gamepad2 } from "lucide-react";

type Project = {
  title: string;
  tag: string;
  description: string;
  href?: string;
  accent: string;
  preview: React.ReactNode;
};

const projects: Project[] = [
  {
    title: "The Grand Virtual Gallery",
    tag: "Interactive Exhibition",
    description:
      "Responsive interactive gallery with WCAG 2.1 keyboard navigation, cinematic landing gate, and volumetric lighting. Built with HTML5, CSS3, and Vanilla JavaScript.",
    href: "/projects/grand-virtual-gallery.html",
    accent: "from-amber-400/20 to-rose-500/10",
    preview: (
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.55_0.15_60/0.5),transparent_60%)]">
        <div className="absolute inset-x-8 top-8 bottom-12 grid grid-cols-3 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-md border border-amber-300/30 bg-amber-100/[0.04] backdrop-blur" />
          ))}
        </div>
        <div className="absolute bottom-4 inset-x-8 text-center font-serif text-amber-200/80 tracking-[0.3em] text-xs">
          GRAND · VIRTUAL · GALLERY
        </div>
      </div>
    ),
  },
  {
    title: "Swiftie Sounds E-Commerce",
    tag: "Retail Storefront",
    description:
      "Dynamic music storefront with cart state management, quick-view modals, and automated print-ready checkout receipts. State-driven Vanilla JS.",
    href: "/projects/swiftie-sounds.html",
    accent: "from-pink-400/30 to-fuchsia-500/10",
    preview: (
      <div className="absolute inset-0 bg-gradient-to-br from-pink-400/30 to-fuchsia-700/20">
        <div className="absolute inset-x-6 top-6 h-6 rounded-full bg-pink-200/30" />
        <div className="absolute inset-x-6 top-16 bottom-6 grid grid-cols-2 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-xl bg-white/10 backdrop-blur border border-white/10" />
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Favorite Albums — Taylor Swift",
    tag: "Card Grid Showcase",
    description:
      "A clean card-grid micro-site exploring CSS Grid, hover affordances, and semantic layout. Bridges visual taste with structural rigor.",
    href: "/projects/favorite-albums.html",
    accent: "from-emerald-400/20 to-teal-500/10",
    preview: (
      <div className="absolute inset-0 bg-emerald-50/[0.04]">
        <div className="absolute inset-x-6 top-6 h-4 w-32 rounded bg-emerald-300/40" />
        <div className="absolute inset-x-6 top-14 bottom-6 grid grid-cols-5 gap-2">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="rounded bg-emerald-300/10 border border-emerald-300/20" />
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "BARYO — Android Game",
    tag: "Capstone · Lead Technical Documenter",
    description:
      "Unity-based Android game centered on Filipino tribal heritage. Directed full software documentation: System Architecture, User Flow matrices, Use Case analyses, deployment manuals.",
    accent: "from-cyan-400/20 to-violet-500/10",
    preview: (
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-violet-600/20 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-cyan-100">
          <Gamepad2 className="size-14 opacity-80" />
          <div className="font-display text-2xl tracking-widest">BARYO</div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-cyan-200/70">Teaser · Coming Soon</div>
        </div>
      </div>
    ),
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title={<>Selected work, <span className="text-gradient">shipped & documented.</span></>}
      description="Click any project to open the live HTML build in a new tab."
    >
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => {
          const inner = (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
              className="group relative rounded-3xl border border-border bg-card-gradient overflow-hidden hover:border-primary/60 hover:shadow-glow transition-all"
            >
              <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${p.accent}`}>
                {p.preview}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-primary font-mono mb-1">/ {p.tag}</div>
                    <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                  </div>
                  {p.href && (
                    <div className="size-9 inline-flex items-center justify-center rounded-full border border-border bg-surface-elevated group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-colors">
                      <ExternalLink className="size-4" />
                    </div>
                  )}
                </div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.description}</p>
              </div>
            </motion.div>
          );
          return p.href ? (
            <a key={p.title} href={p.href} target="_blank" rel="noreferrer" className="block">
              {inner}
            </a>
          ) : (
            <div key={p.title}>{inner}</div>
          );
        })}
      </div>
    </Section>
  );
}
