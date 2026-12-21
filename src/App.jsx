import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import heroArt from './assets/hero-3d-dev.jpg';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full min-h-screen">
        <Navbar />
        <main className="w-full">
          <Hero />
          <AboutSection portraitSrc={heroArt} />
          <ExperienceSection />
          <ProjectsSection />
        </main>
        <ContactSection />
      </div>
    </MotionConfig>
  );
}
