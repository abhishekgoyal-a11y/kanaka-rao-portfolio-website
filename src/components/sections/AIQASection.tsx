"use client";

import { motion } from "framer-motion";
import {
  Camera,
  CheckCircle2,
  ClipboardList,
  Image,
  SearchX,
  Sparkles,
  Workflow,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

const phases = [
  {
    icon: Image,
    phase: "Image Generation",
    activity: "Prompt → output verification",
    description:
      "Tested generative-AI image creation on Pixel devices — verified accuracy of produced images against prompt intent across a range of inputs.",
  },
  {
    icon: CheckCircle2,
    phase: "Prompt Consistency",
    activity: "Output-stability checks",
    description:
      "Validated prompt-output consistency — re-running prompts to check for drift and surfacing inconsistencies to the device team.",
  },
  {
    icon: ClipboardList,
    phase: "Validation Criteria",
    activity: "Criteria adopted by 20-member team",
    description:
      "Defined validation criteria for ML model outputs on Pixel devices — adopted by the wider 20-member device test team as the shared standard.",
  },
  {
    icon: Camera,
    phase: "AI-Camera Features",
    activity: "Image quality + ML output",
    description:
      "Combined camera image-quality assessment with ML output validation — covering the device features where generative AI meets physical capture.",
  },
  {
    icon: SearchX,
    phase: "Defect Logging",
    activity: "Buganizer + 90%+ valid ratio",
    description:
      "Logged AI-feature defects with reproducible evidence in Buganizer — maintained a 90%+ valid-defect ratio across 300+ reports.",
  },
  {
    icon: Sparkles,
    phase: "Scale",
    activity: "40+ Android builds",
    description:
      "AI-feature validation across 40+ Android builds during Pixel release cycles — from Taiwan onsite assignments and Bengaluru.",
  },
];

export function AIQASection() {
  const reduced = usePrefersReducedMotion();

  return (
    <section id="ai-qa" className="section-padding" aria-label="AI Feature Testing">
      <div className="container-wide">
        <SectionHeading
          eyebrow="AI & QA"
          title="AI Feature Testing on Devices"
          description="Validating generative-AI image creation and prompt-output consistency on Pixel devices — criteria adopted across a 20-member device test team."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase, i) => {
            const Icon = phase.icon;
            return (
              <motion.div
                key={phase.phase}
                initial={reduced ? undefined : { opacity: 0, y: 14 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={reduced ? undefined : { y: -3 }}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md hover:border-primary/30"
              >
                <span
                  aria-hidden
                  className="absolute right-3 top-1 select-none text-7xl font-black leading-none text-foreground/[0.04]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div
                  aria-hidden
                  className="absolute left-0 top-4 bottom-4 w-0.5 rounded-full bg-gradient-to-b from-primary/80 to-primary/20"
                />

                <div className="relative pl-3">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-primary/70">
                        {phase.phase}
                      </div>
                      <div className="text-sm font-semibold text-foreground">
                        {phase.activity}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {phase.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 8 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-6 flex flex-wrap items-center gap-4 rounded-xl border border-primary/20 bg-primary/5 px-6 py-4"
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
            <Workflow className="h-3.5 w-3.5" />
            Context
          </div>
          <div className="flex flex-wrap gap-2">
            {["Google Pixel", "Android", "Generative AI", "Image Accuracy", "ML Output Validation"].map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 rounded-md border border-primary/20 bg-card px-2.5 py-1 text-xs font-medium text-foreground/85"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
