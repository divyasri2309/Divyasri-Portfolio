import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Card } from "../components/Card";
import { FadeIn } from "../components/FadeIn";
import { SectionHeading } from "../components/SectionHeading";
import { profile } from "../data/profile";

export const About = () => (
  <section id="about" className="mx-auto max-w-6xl px-6 py-16">
    <FadeIn>
      <SectionHeading
        eyebrow="About"
        title="Profile and quick facts"
        subtitle={profile.summary}
      />
    </FadeIn>
    <div className="grid gap-8 md:grid-cols-[1fr_1.4fr]">
      <FadeIn>
        <Card className="space-y-5">
          <div>
            <p className="tag text-xs text-muted">Location</p>
            <p className="mt-2 text-lg font-semibold text-text">{profile.location}</p>
          </div>
          <div>
            <p className="tag text-xs text-muted">Contact</p>
            <div className="mt-2 space-y-2 text-sm text-muted">
              <p className="flex items-center gap-2">
                <Mail size={14} />
                {profile.email}
              </p>
              <p className="flex items-center gap-2">
                <Phone size={14} />
                {profile.phone}
              </p>
              <p className="flex items-center gap-2">
                <MapPin size={14} />
                {profile.location}
              </p>
            </div>
          </div>
          <div>
            <p className="tag text-xs text-muted">Online</p>
            <div className="mt-2 space-y-2 text-sm">
              <a
                className="link-underline focus-ring flex w-fit items-center gap-2 text-text"
                href={profile.linkedIn}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={14} />
                LinkedIn
              </a>
              <a
                className="link-underline focus-ring flex w-fit items-center gap-2 text-text"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={14} />
                GitHub
              </a>
            </div>
          </div>
        </Card>
      </FadeIn>
      <FadeIn>
        <Card className="space-y-5">
          <h3 className="text-xl font-semibold text-text">Profile</h3>
          <p className="text-sm text-muted">{profile.summary}</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="tag text-xs text-muted">Education</p>
              <ul className="mt-2 space-y-2 text-sm text-text">
                {profile.education.map((item) => (
                  <li key={item.degree}>
                    <p className="font-semibold">{item.degree}</p>
                    <p className="text-muted">{item.date}</p>
                    {item.gpa ? <p className="text-muted">{item.gpa}</p> : null}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="tag text-xs text-muted">Focus Areas</p>
              <ul className="mt-2 space-y-2 text-sm text-text">
                <li>Dashboards & KPI reporting</li>
                <li>Statistical modeling</li>
                <li>Machine learning pipelines</li>
              </ul>
            </div>
          </div>
        </Card>
      </FadeIn>
    </div>
  </section>
);
