import { Tag } from "../components/Tag";

export const Footer = () => (
  <footer className="border-t border-border py-8">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted md:flex-row">
      <p>© Divyasri Kankanala. All rights reserved.</p>
      <Tag className="border-teal text-teal">Beaumont, TX 77705</Tag>
    </div>
  </footer>
);
