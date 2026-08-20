import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#skills", label: "skills" },
  { href: "#work", label: "work" },
  { href: "#craft", label: "craft" },
  { href: "#about", label: "about" },
  { href: "#contact", label: "contact" },
];

export default function Nav() {
  return (
    <nav className="sticky top-0 z-10 border-b border-border bg-bg/85 backdrop-blur-md">
      <div className="max-w-[920px] mx-auto px-8 py-4 flex items-center justify-between">
        <span className="font-display font-semibold text-sm text-text-primary">
          Aakanksha N
        </span>
        <div className="flex items-center gap-7">
          <ul className="flex gap-7 list-none">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs text-text-secondary hover:text-text-primary transition-colors duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
