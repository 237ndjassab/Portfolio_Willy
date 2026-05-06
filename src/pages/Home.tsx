import { AboutSection } from "../components/common/AboutSection.tsx";
import { ContactSection } from "../components/common/ContactSection.tsx";
import { Footer } from "../components/common/Footer.tsx";
import { HeroSection } from "../components/common/HeroSection.tsx";
import { Navbar } from "../components/common/NavBar.tsx";
import { ProjectsSection } from "../components/common/ProjectsSection.tsx";
import { SkillsSection } from "../components/common/SkillsSection.tsx";
import { StarBackground } from "../components/common/StarBackground.tsx";
import { ThemeToggle } from "../theme/ThemeToggle.tsx";

const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Theme Toggle */}
      <ThemeToggle />
      {/* Background Effects */}
      <StarBackground />
      {/* Navbar */}
      <Navbar />
      {/* Main Content */}
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
