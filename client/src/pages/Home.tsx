import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/contexts/LanguageContext";

export default function Home() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white font-sans">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <Projects />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
