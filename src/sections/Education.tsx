import { Card } from "../components/Card";
import { FadeIn } from "../components/FadeIn";
import { SectionHeading } from "../components/SectionHeading";
import { profile } from "../data/profile";

export const Education = () => (
  <section id="education" className="mx-auto max-w-6xl px-6 py-16">
    <FadeIn>
      <SectionHeading
        eyebrow="Education"
        title="Academic foundation"
        subtitle="Graduate and undergraduate degrees."
      />
    </FadeIn>
    <div className="grid gap-6 md:grid-cols-2">
      {profile.education.map((item) => (
        <FadeIn key={item.degree}>
          <Card>
            <p className="text-lg font-semibold text-text">{item.degree}</p>
            <p className="text-sm text-muted">{item.date}</p>
            {item.gpa ? <p className="mt-2 text-sm text-muted">{item.gpa}</p> : null}
          </Card>
        </FadeIn>
      ))}
    </div>
  </section>
);
