import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CurrentlyBuilding } from './components/CurrentlyBuilding';
import { ProjectsSection } from './components/ProjectsSection';
import { ContributionsGraph } from './components/ContributionsGraph';
import { Footer } from './components/Footer';
import { SketchDivider } from './components/HandDrawnDoodles';
import { useSamosaPresence } from './hooks/useSamosaPresence';

export function App() {
  const presence = useSamosaPresence();

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9f4] text-[#1e1d1a] selection:bg-[#587b69]/20">
      <Navbar presence={presence} />
      <main className="flex-1">
        <Hero presence={presence} />
        <SketchDivider />
        <CurrentlyBuilding />
        <SketchDivider />
        <ProjectsSection />
        <ContributionsGraph />
      </main>
      <Footer presence={presence} />
    </div>
  );
}

export default App;
