import RevealSection from "./RevealSection";
import { SiSpring, SiTypescript, SiNextdotjs } from "react-icons/si";
import { FaReact, FaDocker, FaGitAlt, FaFigma, FaServer, FaProjectDiagram, FaLayerGroup, FaCogs, FaJava } from "react-icons/fa6";

const skillIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Java": FaJava,
  "Spring Boot": SiSpring,
  "REST APIs": FaServer,
  "Microservices": FaProjectDiagram,
  "React": FaReact,
  "Next.js": SiNextdotjs,
  "TypeScript": SiTypescript,
  "Micro-frontends": FaLayerGroup,
  "Docker": FaDocker,
  "Git": FaGitAlt,
  "CI/CD": FaCogs,
  "Figma": FaFigma,
};

const skillColors: Record<string, string> = {
  "Java": "#007396",
  "Spring Boot": "#6db33f",
  "REST APIs": "#f59e0b",
  "Microservices": "#8b5cf6",
  "React": "#61dafb",
  "Next.js": "#000000",
  "TypeScript": "#3178c6",
  "Micro-frontends": "#ec4899",
  "Docker": "#2496ed",
  "Git": "#f05032",
  "CI/CD": "#10b981",
  "Figma": "#f24e1e",
};

const groups = [
  { title: "Backend", items: ["Java", "Spring Boot", "REST APIs", "Microservices"] },
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Micro-frontends"] },
  { title: "Tooling", items: ["Docker", "Git", "CI/CD", "Figma"] },
];

export default function Skills() {
  return (
    <RevealSection id="skills" className="bg-surface py-[110px]">
      <div className="max-w-[920px] mx-auto px-8">
        <h2 className="font-display font-semibold text-2xl mb-9">
          Skills and stack
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {groups.map((group) => (
            <div
              key={group.title}
              className="bg-bg border border-border rounded-xl p-5 transition-all duration-500 hover:-translate-y-1 hover:border-accent"
            >
              <h3 className="font-display font-medium text-[15px] mb-3">
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-2 list-none">
                {group.items.map((item) => {
                  const Icon = skillIcons[item];
                  const color = skillColors[item];
                  return (
                    <li
                      key={item}
                      className="text-xs text-text-secondary bg-surface-2 px-2.5 py-1.5 rounded-md flex items-center gap-1.5"
                    >
                      {Icon && (
                        <span style={{ color }} className="w-3.5 h-3.5 flex items-center justify-center">
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                      )}
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
