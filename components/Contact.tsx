import RevealSection from "./RevealSection";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";

const links = [
  { label: "email", href: "mailto:aakankshangowda@gmail.com", icon: FaEnvelope, color: "#ea4335" },
  { label: "linkedin", href: "https://www.linkedin.com/in/aakanksha-gowda/", icon: FaLinkedin, color: "#0077b5" },
  { label: "github", href: "https://github.com/aakankshangowda", icon: FaGithub, color: "#333333" },
];

export default function Contact() {
  return (
    <RevealSection id="contact" className="bg-surface py-[110px]">
      <div className="max-w-[920px] mx-auto px-8">
        <h2 className="font-display font-semibold text-2xl mb-3">
          Let&apos;s talk
        </h2>
        <p className="text-sm text-text-secondary mb-7">
          Open to new opportunities — reach out here.
        </p>
        <div className="flex gap-3.5 flex-wrap">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.label}
                href={link.href}
                className="border border-border-strong rounded-lg px-5 py-3 text-[13px] text-text-primary transition-all duration-300 hover:border-accent hover:-translate-y-0.5 flex items-center gap-2"
              >
                <span style={{ color: link.color }} className="flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </span>
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
