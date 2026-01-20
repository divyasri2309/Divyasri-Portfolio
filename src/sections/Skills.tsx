import { FadeIn } from "../components/FadeIn";
import { SectionHeading } from "../components/SectionHeading";
import { Tag } from "../components/Tag";
import { profile } from "../data/profile";

export const Skills = () => (
  <section id="skills" className="mx-auto max-w-6xl px-6 py-16">
    <FadeIn>
      <SectionHeading
        eyebrow="Skills"
        title="Technical toolkit"
        subtitle="Skills grouped by programming, visualization, ML, and tooling."
      />
    </FadeIn>
    <div className="grid gap-6 md:grid-cols-2">
      {Object.entries(profile.skills).map(([group, skills]) => (
        <FadeIn key={group}>
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-text">{group}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Tag key={skill}>{skill}</Tag>
              ))}
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  </section>
);
