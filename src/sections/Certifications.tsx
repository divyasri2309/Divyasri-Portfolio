import { Card } from "../components/Card";
import { FadeIn } from "../components/FadeIn";
import { SectionHeading } from "../components/SectionHeading";
import { profile } from "../data/profile";

export const Certifications = () => (
  <section id="certifications" className="mx-auto max-w-6xl px-6 py-16">
    <FadeIn>
      <SectionHeading
        eyebrow="Certifications"
        title="Credentials and training"
        subtitle="Completed certifications."
      />
    </FadeIn>
    <div className="grid gap-4 md:grid-cols-2">
      {profile.certifications.map((certification) => (
        <FadeIn key={certification.name}>
          <Card className="space-y-2">
            <p className="text-base font-semibold text-text">{certification.name}</p>
            <p className="text-sm text-muted">{certification.issuer}</p>
          </Card>
        </FadeIn>
      ))}
    </div>
  </section>
);
