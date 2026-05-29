import { motion } from "framer-motion";
import { Section } from "./Section";
import { ExternalLink } from "lucide-react";
import ciscoEmblem from "@/assets/cisco-emblem.png";
import tesdaEmblem from "@/assets/tesda-emblem.png";

const certs = [
  {
    emblem: tesdaEmblem,
    name: "National Certificate II — Computer Systems Servicing",
    issuer: "TESDA",
    description:
      "Competent in installing, configuring, maintaining, and repairing computer hardware, enterprise networks, and servers.",
    href: "/files/NCII_Certificate.pdf",
    bg: "bg-white",
  },
  {
    emblem: ciscoEmblem,
    name: "Digital Safety and Security Awareness",
    issuer: "Cisco Networking Academy",
    description:
      "Credentialed in threat identification, network vulnerability assessment, and endpoint protection.",
    href: "/files/Cisco_Certificate.pdf",
    bg: "bg-emerald-50",
  },
];

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title={<>Verified by <span className="text-gradient">TESDA & Cisco.</span></>}
      description="Click any badge to open the full credential."
    >
      <div className="grid md:grid-cols-2 gap-6">
        {certs.map((c, i) => (
          <motion.a
            key={c.name}
            href={c.href}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="group rounded-3xl border border-border bg-card-gradient p-6 flex gap-6 items-center hover:border-primary/60 hover:shadow-glow transition-all"
          >
            <div className={`shrink-0 size-28 sm:size-32 rounded-2xl ${c.bg} p-3 flex items-center justify-center border border-border`}>
              <img src={c.emblem} alt={`${c.issuer} emblem`} className="max-w-full max-h-full object-contain" />
            </div>
            <div className="flex-1">
              <div className="text-xs text-primary font-mono mb-1">/ {c.issuer}</div>
              <h3 className="font-display text-lg font-semibold leading-snug">{c.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.description}</p>
              <div className="mt-3 inline-flex items-center gap-1.5 text-sm text-primary group-hover:gap-2.5 transition-all">
                View Certificate <ExternalLink className="size-3.5" />
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </Section>
  );
}
