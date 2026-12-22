"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExperienceTimeline } from "@/components/ui/ExperienceTimeline";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="section-padding"
      aria-label="Experience"
    >
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Experience"
          title="Where I&rsquo;ve been building quality."
          description="7+ years across Virtusa (PMI mobile automation lead), Wipro (Google Pixel, Bank of America, Energy Safe Victoria), EA Sports (AAA games), and UnitedHealth Group (OptumRx)."
        />
        <ExperienceTimeline items={experience} />
      </div>
    </section>
  );
}
