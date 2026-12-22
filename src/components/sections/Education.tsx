"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  achievements,
  certifications,
  education,
} from "@/data/education";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

export function Education() {
  const reduced = usePrefersReducedMotion();
  const hasCerts = certifications.length > 0;
  const hasAchievements = achievements.length > 0;
  const columnCount = 1 + (hasCerts ? 1 : 0) + (hasAchievements ? 1 : 0);
  const cols =
    columnCount === 3
      ? "lg:grid-cols-3"
      : columnCount === 2
      ? "lg:grid-cols-2"
      : "lg:grid-cols-1";

  return (
    <section
      id="education"
      className="section-padding"
      aria-label="Education and achievements"
    >
      <div className="container-wide">
        <SectionHeading
          eyebrow="Education"
          title="Credentials & recognitions."
          description="Formal education and notable career achievements."
        />

        <div className={`grid gap-5 ${cols}`}>
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 14 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="relative overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm"
          >
            <div
              aria-hidden
              className="absolute left-0 right-0 top-0 h-0.5 bg-gradient-to-r from-violet-500/40 via-violet-500 to-violet-500/40"
            />
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10 text-violet-500">
                <GraduationCap className="h-4 w-4" />
              </div>
              <h3 className="font-heading text-sm font-bold uppercase tracking-widest text-foreground/80">
                Education
              </h3>
            </div>
            <ul className="flex flex-col gap-4">
              {education.map((item) => (
                <li key={item.degree}>
                  <div className="text-sm font-semibold text-foreground">
                    {item.degree}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {item.institution}
                  </div>
                  {item.period && (
                    <div className="mt-1 text-xs font-mono text-muted-foreground">
                      {item.period}
                    </div>
                  )}
                  {item.detail && (
                    <div className="mt-2 inline-block rounded-md border border-border bg-muted/50 px-2 py-0.5 font-mono text-[11px] text-foreground/80">
                      {item.detail}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          {hasCerts && (
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 14 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="relative overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              <div
                aria-hidden
                className="absolute left-0 right-0 top-0 h-0.5 bg-gradient-to-r from-blue-500/40 via-blue-500 to-blue-500/40"
              />
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500">
                  <Award className="h-4 w-4" />
                </div>
                <h3 className="font-heading text-sm font-bold uppercase tracking-widest text-foreground/80">
                  Certifications
                </h3>
              </div>
              <ul className="flex flex-col gap-3">
                {certifications.map((c) => (
                  <li
                    key={c.title}
                    className="flex items-start gap-2 border-b border-border/60 pb-3 last:border-b-0 last:pb-0"
                  >
                    <span
                      aria-hidden
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-foreground">
                        {c.title}
                      </div>
                      <div className="mt-0.5 text-xs text-muted-foreground">
                        {c.issuer}
                        {c.date && <span> · {c.date}</span>}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {hasAchievements && (
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 14 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.16 }}
              className="relative overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              <div
                aria-hidden
                className="absolute left-0 right-0 top-0 h-0.5 bg-gradient-to-r from-amber-500/40 via-amber-500 to-amber-500/40"
              />
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
                  <Star className="h-4 w-4" />
                </div>
                <h3 className="font-heading text-sm font-bold uppercase tracking-widest text-foreground/80">
                  Notable Achievements
                </h3>
              </div>
              <ul className="flex flex-col gap-3">
                {achievements.map((a) => (
                  <li
                    key={a.title}
                    className="border-b border-border/60 pb-3 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-start gap-2">
                      <Star
                        aria-hidden
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-foreground">
                          {a.title}
                        </div>
                        {a.detail && (
                          <div className="mt-0.5 text-xs text-muted-foreground">
                            {a.detail}
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
