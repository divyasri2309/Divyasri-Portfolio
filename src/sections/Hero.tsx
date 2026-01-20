import { ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { FadeIn } from "../components/FadeIn";
import { Tag } from "../components/Tag";
import { profile } from "../data/profile";

export const Hero = () => (
  <section id="hero" className="mx-auto max-w-6xl px-6 pb-16 pt-16 md:pt-24">
    <FadeIn>
      <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <p className="tag text-xs uppercase tracking-[0.4em] text-muted">Portfolio</p>
          <h1 className="text-4xl font-semibold text-text md:text-6xl">
            {profile.name}
          </h1>
          <p className="text-lg text-muted md:text-xl">{profile.title}</p>
          <p className="max-w-xl text-base text-muted md:text-lg">
            {profile.summary}
          </p>
          <p className="text-sm font-medium text-text">
            Skilled in Python, SQL, Tableau, Power BI, and statistical modeling.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-text px-5 py-2 text-sm font-semibold text-background transition hover:opacity-90"
            >
              View Projects
              <ArrowUpRight size={16} />
            </a>
            <a
              href="/resume.pdf"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 text-sm font-semibold text-text"
              target="_blank"
              rel="noreferrer"
            >
              Open Resume
              <Download size={16} />
            </a>
          </div>
          <div className="flex flex-wrap gap-3">
            <Tag>
              <MapPin size={14} />
              {profile.location}
            </Tag>
            <Tag>
              <Phone size={14} />
              {profile.phone}
            </Tag>
            <Tag>
              <Mail size={14} />
              {profile.email}
            </Tag>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-6">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-text">Highlights</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li>Fraud detection achieved 99.2% accuracy with AUC 0.98.</li>
              <li>IEEE-published research on age and gender prediction.</li>
              <li>Tableau dashboards for KPI reporting and stakeholder insights.</li>
            </ul>
          </div>
          <div className="card p-6">
            <p className="tag text-xs text-muted">Primary Tools</p>
            <p className="mt-3 text-base font-semibold text-text">Python · SQL · Tableau · Power BI</p>
          </div>
        </div>
      </div>
    </FadeIn>
  </section>
);
