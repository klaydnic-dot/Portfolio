import { motion } from "framer-motion";
import { Section } from "./Section";

const groups = [
  {
    title: "Frontend & Web",
    skills: ["HTML5", "CSS3", "JavaScript ES6+", "React", "Responsive Design", "WCAG 2.1 / ARIA", "Tailwind CSS", "Figma"],
  },
  {
    title: "LinkedIn Industry Knowledge",
    skills: [
      "Web Systems and Technologies",
      "Technical Writing and Communication",
      "Prompt Engineering",
      "Risk Assessment and Management",
      "Network Security Fundamentals",
      "Information Security",
      "Digital Threat Mitigation",
      "Cybersecurity Awareness",
    ],
  },
  {
    title: "Documentation & Process",
    skills: ["System Architecture", "Use Case Analysis", "User Flow Matrices", "Game Design Documents", "Agile / Sprints", "ISO Usability"],
  },
  {
    title: "Systems & Tooling",
    skills: ["Computer Systems Servicing (NC II)", "Basic Networking", "Hardware Diagnostics", "Endpoint Security", "Git / GitHub", "AI-Assisted Dev"],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={<>A frontend toolkit, sharpened with <span className="text-gradient">documentation & security.</span></>}
    >
      <div className="grid md:grid-cols-2 gap-5">
        {groups.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="rounded-3xl border border-border bg-card-gradient p-7"
          >
            <div className="text-sm text-primary font-mono mb-4">/ {g.title}</div>
            <div className="flex flex-wrap gap-2">
              {g.skills.map((s) => (
                <span
                  key={s}
                  className="text-sm px-3 py-1.5 rounded-full border border-border bg-surface-elevated text-foreground/90 hover:border-primary/60 hover:text-primary transition-colors"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
