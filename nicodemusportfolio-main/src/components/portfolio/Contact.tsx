import { motion } from "framer-motion";
import { Section } from "./Section";
import { Mail, Phone, MapPin, Linkedin, Github, Facebook, Instagram, Download } from "lucide-react";

const socials = [
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/jervinclydenicodemus", handle: "@jervinclydenicodemus" },
  { icon: Github, label: "GitHub", href: "https://github.com/klaydnic-dot", handle: "@klaydnic-dot" },
  { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/kleid.avery", handle: "@kleid.avery" },
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/kleid_avery", handle: "@kleid_avery" },
];

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={<>Let's build <span className="text-gradient">something together.</span></>}
      description="Open to OJT / internship opportunities at Concentrix, IBM, Teleperformance and other industry leaders."
    >
      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-border bg-card-gradient p-8 flex flex-col gap-5"
        >
          <a href="mailto:klaydnic@gmail.com" className="flex items-center gap-4 group">
            <div className="size-11 rounded-xl bg-surface-elevated border border-border flex items-center justify-center group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-colors">
              <Mail className="size-5" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Email</div>
              <div className="font-medium">klaydnic@gmail.com</div>
            </div>
          </a>
          <a href="tel:+639639988214" className="flex items-center gap-4 group">
            <div className="size-11 rounded-xl bg-surface-elevated border border-border flex items-center justify-center group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-colors">
              <Phone className="size-5" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Phone</div>
              <div className="font-medium">+63 963 998 8214</div>
            </div>
          </a>
          <div className="flex items-center gap-4">
            <div className="size-11 rounded-xl bg-surface-elevated border border-border flex items-center justify-center">
              <MapPin className="size-5" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Location</div>
              <div className="font-medium">Valenzuela City, Metro Manila, PH</div>
            </div>
          </div>
          <a
            href="/files/Nicodemus_CV.pdf"
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center justify-center gap-2 bg-gradient-primary text-primary-foreground font-medium px-5 py-3 rounded-full hover:shadow-glow transition-all"
          >
            <Download className="size-4" /> Download Full CV
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 gap-4"
        >
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group rounded-2xl border border-border bg-card-gradient p-5 hover:border-primary/60 hover:shadow-glow transition-all"
            >
              <s.icon className="size-6 text-primary mb-3 group-hover:scale-110 transition-transform" />
              <div className="font-medium">{s.label}</div>
              <div className="text-xs text-muted-foreground truncate">{s.handle}</div>
            </a>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
