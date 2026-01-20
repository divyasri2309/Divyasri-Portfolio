import { ArrowUpRight } from "lucide-react";
import { Card } from "../components/Card";
import { FadeIn } from "../components/FadeIn";
import { SectionHeading } from "../components/SectionHeading";
import { Tag } from "../components/Tag";
import { profile } from "../data/profile";

export const Projects = () => (
  <section id="projects" className="mx-auto max-w-6xl px-6 py-16">
    <FadeIn>
      <SectionHeading
        eyebrow="Projects"
        title="Selected case studies"
        subtitle="Project summaries, metrics, and tools used."
      />
    </FadeIn>
    <div className="grid gap-8">
      {profile.projects.map((project) => (
        <FadeIn key={project.title}>
          <Card className="grid gap-6 md:grid-cols-[1.3fr_0.7fr]">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xl font-semibold text-text">{project.title}</h3>
                <span className="tag text-xs text-muted">{project.date}</span>
              </div>
              <p className="mt-3 text-sm text-muted">{project.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-border p-4">
              <p className="tag text-xs text-muted">Key metrics</p>
              <ul className="mt-3 space-y-2 text-sm text-text">
                {project.metrics.map((metric) => (
                  <li key={metric} className="flex gap-2">
                    <ArrowUpRight size={14} className="mt-0.5 text-accent" />
                    <span>{metric}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </FadeIn>
      ))}
    </div>
  </section>
);
