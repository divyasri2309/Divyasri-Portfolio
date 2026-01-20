import { Download, Github, Linkedin, Mail, Phone } from "lucide-react";
import { Card } from "../components/Card";
import { FadeIn } from "../components/FadeIn";
import { SectionHeading } from "../components/SectionHeading";
import { profile } from "../data/profile";

export const Contact = () => (
  <section id="contact" className="mx-auto max-w-6xl px-6 py-16">
    <FadeIn>
      <SectionHeading
        eyebrow="Contact"
        title="Connect with Divyasri"
        subtitle="Contact details and resume download."
      />
    </FadeIn>
    <div className="grid gap-6 md:grid-cols-2">
      <FadeIn>
        <Card className="space-y-4">
          <div className="flex items-center gap-3">
            <Mail className="text-accent" size={18} />
            <div>
              <p className="text-sm text-muted">Email</p>
              <a
                className="link-underline focus-ring text-sm font-semibold text-text"
                href="mailto:kankanaladivyasri23@gmail.com"
              >
                {profile.email}
              </a>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="text-accent" size={18} />
            <div>
              <p className="text-sm text-muted">Phone</p>
              <a
                className="link-underline focus-ring text-sm font-semibold text-text"
                href="tel:+14092719851"
              >
                {profile.phone}
              </a>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Linkedin className="text-accent" size={18} />
            <div>
              <p className="text-sm text-muted">LinkedIn</p>
              <a
                className="link-underline focus-ring text-sm font-semibold text-text"
                href={profile.linkedIn}
                target="_blank"
                rel="noreferrer"
              >
                divyasri-kankanala-699b3120b
              </a>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Github className="text-accent" size={18} />
            <div>
              <p className="text-sm text-muted">GitHub</p>
              <a
                className="link-underline focus-ring text-sm font-semibold text-text"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                divyasri2309
              </a>
            </div>
          </div>
        </Card>
      </FadeIn>
      <FadeIn>
        <Card className="flex h-full flex-col justify-between gap-6">
          <div>
            <p className="tag text-xs text-muted">Resume</p>
            <p className="mt-3 text-sm text-muted">
              Access the resume PDF for full experience, skills, and project details.
            </p>
          </div>
          <a
            href="/resume.pdf"
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-text px-5 py-3 text-sm font-semibold text-background"
            target="_blank"
            rel="noreferrer"
          >
            Open Resume
            <Download size={16} />
          </a>
        </Card>
      </FadeIn>
    </div>
  </section>
);
