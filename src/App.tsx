import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CurrentlyBuilding } from './components/CurrentlyBuilding';
import { ProjectsSection } from './components/ProjectsSection';
import { Footer } from './components/Footer';
import { SketchDivider } from './components/HandDrawnDoodles';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9f4] text-[#1e1d1a] selection:bg-[#587b69]/20">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SketchDivider />
        <CurrentlyBuilding />
        <SketchDivider />
        <ProjectsSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
