import { ExternalLink } from "lucide-react";
import { Card } from "../components/Card";
import { FadeIn } from "../components/FadeIn";
import { SectionHeading } from "../components/SectionHeading";
import { profile } from "../data/profile";

export const Publication = () => (
  <section id="publication" className="mx-auto max-w-6xl px-6 py-16">
    <FadeIn>
      <SectionHeading
        eyebrow="Publication"
        title="Featured research"
        subtitle="IEEE conference publication."
      />
    </FadeIn>
    <FadeIn>
      <Card className="flex flex-col gap-4">
        <div>
          <p className="text-lg font-semibold text-text">{profile.publication.title}</p>
          <p className="text-sm text-muted">
            {profile.publication.authors} ({profile.publication.year})
          </p>
          <p className="text-sm text-muted">{profile.publication.venue}</p>
        </div>
        <a
          className="link-underline focus-ring inline-flex items-center gap-2 text-sm font-semibold text-text"
          href={profile.publication.doi}
          target="_blank"
          rel="noreferrer"
        >
          View DOI
          <ExternalLink size={16} />
        </a>
      </Card>
    </FadeIn>
  </section>
);
