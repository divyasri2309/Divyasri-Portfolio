import { useState } from "react";
import { Card } from "../components/Card";
import { FadeIn } from "../components/FadeIn";
import { SectionHeading } from "../components/SectionHeading";
import { profile } from "../data/profile";

export const Experience = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeRole = profile.experience[activeIndex];

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-16">
      <FadeIn>
      <SectionHeading
        eyebrow="Experience"
        title="Professional impact"
        subtitle="Roles, dates, and key contributions."
      />
      </FadeIn>
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeIn>
          <div className="space-y-4">
            {profile.experience.map((role, index) => (
              <button
                key={`${role.role}-${role.company}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`focus-ring w-full rounded-2xl border px-5 py-4 text-left transition ${
                  activeIndex === index
                    ? "border-teal bg-surface text-text"
                    : "border-border text-muted hover:border-teal"
                }`}
              >
                <p className="text-sm font-semibold text-text">{role.role}</p>
                <p className="text-xs text-muted">{role.company}</p>
                <p className="text-xs text-muted">{role.date}</p>
              </button>
            ))}
          </div>
        </FadeIn>
        <FadeIn>
          <Card className="space-y-4">
            <div>
              <p className="text-lg font-semibold text-text">{activeRole.role}</p>
              <p className="text-sm text-muted">
                {activeRole.company} · {activeRole.location}
              </p>
              <p className="text-sm text-muted">{activeRole.date}</p>
            </div>
            <ul className="space-y-2 text-sm text-muted">
              {activeRole.highlights.map((highlight) => (
                <li key={highlight}>• {highlight}</li>
              ))}
            </ul>
          </Card>
        </FadeIn>
      </div>
    </section>
  );
};
