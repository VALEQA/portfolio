import { useState, lazy, Suspense } from 'react';
import type { Project } from './types/portfolio';
import { useLenisSmoothScroll } from './hooks/useLenisSmoothScroll';
import { NavigationBar } from './components/navigation/NavigationBar';
import { HeroSection } from './components/hero/HeroSection';
import { WelcomeAnimation } from './components/hero/WelcomeAnimation';
import { BeachAtmosphereProvider } from './context/BeachAtmosphereProvider';

// Lazy-loaded below-the-fold sections for instant initial page render
const EditorialProfile = lazy(() =>
  import('./components/profile/EditorialProfile').then((m) => ({ default: m.EditorialProfile }))
);
const ProjectShowcase = lazy(() =>
  import('./components/projects/ProjectShowcase').then((m) => ({ default: m.ProjectShowcase }))
);
const TechGrid = lazy(() =>
  import('./components/tech/TechGrid').then((m) => ({ default: m.TechGrid }))
);
const JourneyTimeline = lazy(() =>
  import('./components/journey/JourneyTimeline').then((m) => ({ default: m.JourneyTimeline }))
);
const ContactSection = lazy(() =>
  import('./components/contact/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const ProjectCaseStudyModal = lazy(() =>
  import('./components/projects/ProjectCaseStudyModal').then((m) => ({ default: m.ProjectCaseStudyModal }))
);

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  useLenisSmoothScroll();

  return (
    <BeachAtmosphereProvider>
      <div className="min-h-screen bg-[#fdf6db] text-[#0f172a] selection:bg-[#0284c7] selection:text-white">
        {showWelcome && (
          <WelcomeAnimation onComplete={() => setShowWelcome(false)} />
        )}

        <NavigationBar />

        <main className="relative">
          <HeroSection />
          <Suspense fallback={null}>
            <EditorialProfile />
            <ProjectShowcase onOpenProject={setActiveModalProject} />
            <TechGrid onOpenProject={setActiveModalProject} />
            <JourneyTimeline />
            <ContactSection />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          {activeModalProject && (
            <ProjectCaseStudyModal
              project={activeModalProject}
              isOpen={!!activeModalProject}
              onClose={() => setActiveModalProject(null)}
            />
          )}
        </Suspense>
      </div>
    </BeachAtmosphereProvider>
  );
}
