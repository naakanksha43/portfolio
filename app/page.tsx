import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Craft from "@/components/Craft";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-bg text-text">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Craft />
      <Contact />
      <Footer />
    </main>
  );
}
