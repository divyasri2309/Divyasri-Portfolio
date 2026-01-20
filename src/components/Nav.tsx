const sections = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "publication", label: "Publication" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

type NavProps = {
  activeSection: string;
};

export const Nav = ({ activeSection }: NavProps) => {
  return (
    <header className="fixed top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className="text-sm font-semibold text-text">
          Divyasri K.
        </a>
        <nav className="hidden items-center gap-6 text-sm text-muted md:flex">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`link-underline transition-colors focus-ring ${
                activeSection === section.id ? "text-text" : "hover:text-text"
              }`}
            >
              {section.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export const navSections = sections;
