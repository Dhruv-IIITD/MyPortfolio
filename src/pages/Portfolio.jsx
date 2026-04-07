import CustomCursor from '../components/portfolio/CustomCursor';
import CircuitBackground from '../components/portfolio/CircuitBackground';
import Navigation from '../components/portfolio/Navigation';
import HeroSection from '../components/portfolio/HeroSection';
import ProjectsSection from '../components/portfolio/ProjectsSection';
import SkillsSection from '../components/portfolio/SkillsSection';
import ResearchSection from '../components/portfolio/ResearchSection';
import ArchiveSection from '../components/portfolio/ArchiveSection';
import FooterSection from '../components/portfolio/FooterSection';

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground font-mono selection:bg-primary/30">
      <CustomCursor />
      <CircuitBackground />
      <Navigation />

      <main className="relative z-10">
        <HeroSection />

        {/* Section divider */}
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        </div>

        <ProjectsSection />

        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        </div>

        <SkillsSection />

        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        </div>

        <ResearchSection />

        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        </div>

        <ArchiveSection />
      </main>

      <FooterSection />
    </div>
  );
}