import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Facebook, Instagram, Mail } from "lucide-react";
import portrait from "@/assets/clyde-portrait.png";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-hero overflow-hidden pt-28 pb-16">
      <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      <div className="container mx-auto px-6 grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center relative">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated/60 backdrop-blur px-3 py-1 text-xs text-muted-foreground mb-6"
          >
            <span className="size-1.5 rounded-full bg-primary animate-pulse" />
            Open to OJT / Internship — Frontend
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tight"
          >
            Jervin Clyde
            <br />
            <span className="text-gradient">Nicodemus</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed"
          >
            Aspiring <span className="text-foreground">Frontend Developer</span>,
            Junior Technical Writer, and Prompt Engineer. I build accessible,
            user-centric interfaces and ship documentation that scales.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="/files/Nicodemus_CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground font-medium px-5 py-3 rounded-full hover:shadow-glow transition-all"
            >
              <Download className="size-4" /> Download CV
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 border border-border bg-surface-elevated/60 backdrop-blur px-5 py-3 rounded-full hover:bg-surface-elevated transition-colors"
            >
              View Projects <ArrowDown className="size-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-8 flex items-center gap-2"
          >
            <SocialIcon href="https://www.linkedin.com/in/jervinclydenicodemus" label="LinkedIn"><Linkedin className="size-4" /></SocialIcon>
            <SocialIcon href="https://github.com/klaydnic-dot" label="GitHub"><Github className="size-4" /></SocialIcon>
            <SocialIcon href="https://www.facebook.com/kleid.avery" label="Facebook"><Facebook className="size-4" /></SocialIcon>
            <SocialIcon href="https://www.instagram.com/kleid_avery" label="Instagram"><Instagram className="size-4" /></SocialIcon>
            <SocialIcon href="mailto:klaydnic@gmail.com" label="Email"><Mail className="size-4" /></SocialIcon>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-6 bg-gradient-primary opacity-30 blur-3xl rounded-full" />
          <div className="relative aspect-square rounded-3xl overflow-hidden border border-border bg-card-gradient shadow-elegant">
            <img
              src={portrait}
              alt="Jervin Clyde Nicodemus"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-border bg-background/70 backdrop-blur px-4 py-3">
              <div>
                <div className="text-xs text-muted-foreground">Based in</div>
                <div className="text-sm font-medium">Valenzuela City, PH</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-muted-foreground">Status</div>
                <div className="text-sm font-medium text-primary">Available</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="size-10 inline-flex items-center justify-center rounded-full border border-border bg-surface-elevated/60 backdrop-blur text-muted-foreground hover:text-foreground hover:border-primary hover:shadow-glow transition-all"
    >
      {children}
    </a>
  );
}
