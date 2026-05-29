import { motion } from "framer-motion";
import { Section } from "./Section";
import { GraduationCap, Trophy, Code2, FileText } from "lucide-react";

const stats = [
  { icon: GraduationCap, label: "BSIT @ PLV", sub: "Expected 2027" },
  { icon: Trophy, label: "ITLYMPICS 2026", sub: "People's Choice Award" },
  { icon: Code2, label: "Frontend", sub: "HTML · CSS · JS · React" },
  { icon: FileText, label: "Tech Writer", sub: "GDD · SAD · UX Docs" },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={<>Building the web, <span className="text-gradient">documenting the system.</span></>}
      description="Third-year Information Technology student specializing in responsive frontend engineering, user-centric UI/UX, and enterprise-grade technical documentation. I bring AI-assisted workflows and certified security awareness to every project I ship."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="rounded-2xl border border-border bg-card-gradient p-6 hover:border-primary/50 transition-colors"
          >
            <s.icon className="size-6 text-primary mb-4" />
            <div className="font-display text-lg font-semibold">{s.label}</div>
            <div className="text-sm text-muted-foreground mt-1">{s.sub}</div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
