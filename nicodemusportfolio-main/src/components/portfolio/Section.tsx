import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="py-24 sm:py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <div className="text-xs uppercase tracking-[0.2em] text-primary mb-3">{eyebrow}</div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight">{title}</h2>
          {description && <p className="mt-4 text-muted-foreground text-lg leading-relaxed">{description}</p>}
        </motion.div>
        {children}
      </div>
    </section>
  );
}
