import RevealSection from "./RevealSection";

export default function About() {
  return (
    <RevealSection id="about" className="py-[110px]">
      <div className="max-w-[920px] mx-auto px-8">
        <h2 className="font-display font-semibold text-2xl mb-4">About</h2>
        <p className="text-[15px] text-text-secondary max-w-[600px] leading-relaxed">
          I started out building the UI for a network analytics web portal at Nokia Solutions and Networks, then took a detour into decision science at Mu Sigma — where I realized I missed building things more than analyzing them. That pulled me back into engineering at CoffeeBeans, working on payments UI for a textile recycling client, and now into full-stack fintech work at Piramal Finance. I'm working toward a senior/staff frontend role, going deeper into the craft with every project along the way.
        </p>
      </div>
    </RevealSection>
  );
}
