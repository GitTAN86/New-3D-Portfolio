import { useState, useEffect } from 'react';
import { HeroSection } from './sections/HeroSection';
import { MarqueeSection } from './sections/MarqueeSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ContactFooterSection } from './sections/ContactFooterSection';
import { AdminConsole } from './components/AdminConsole';
import { 
  loadPortfolioData, 
  savePortfolioData, 
  resetPortfolioData
} from './data/portfolioData';
import type { PortfolioData } from './data/portfolioData';

function App() {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(loadPortfolioData());
  const [isAdminView, setIsAdminView] = useState(false);

  // Set page type on mount & handle URL query changes
  useEffect(() => {
    const checkAdminView = () => {
      setIsAdminView(window.location.search.includes('admin=true'));
    };
    checkAdminView();
    window.addEventListener('popstate', checkAdminView);
    return () => window.removeEventListener('popstate', checkAdminView);
  }, []);

  // Keyboard shortcut Ctrl + Alt + A to open admin console in a new tab
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.altKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        window.open(window.location.origin + '?admin=true', '_blank');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSaveData = (newData: PortfolioData) => {
    savePortfolioData(newData);
    setPortfolioData(newData);
  };

  const handleResetData = () => {
    const defaultData = resetPortfolioData();
    setPortfolioData(defaultData);
  };

  const handleOpenAdminTab = () => {
    window.open(window.location.origin + '?admin=true', '_blank');
  };

  if (isAdminView) {
    return (
      <div className="bg-[#0C0C0C] min-h-screen w-screen text-[#D7E2EA] antialiased select-none">
        <AdminConsole
          data={portfolioData}
          onSave={handleSaveData}
          onReset={handleResetData}
          onClose={() => {
            // Redirect back to main page or close window if opened as new tab
            try {
              window.close();
              // Fallback if window.close() doesn't execute (e.g. not opened by script)
              setTimeout(() => {
                window.location.href = '/';
              }, 100);
            } catch (e) {
              window.location.href = '/';
            }
          }}
        />
      </div>
    );
  }

  return (
    <div className="bg-[#0C0C0C] min-h-screen w-full overflow-x-clip text-[#D7E2EA] antialiased">
      <HeroSection data={portfolioData.hero} />
      <MarqueeSection />
      <AboutSection data={portfolioData.about} />
      <ServicesSection services={portfolioData.services} />
      <ProjectsSection projects={portfolioData.projects} />
      <ContactFooterSection 
        pricing={portfolioData.pricing} 
        contact={portfolioData.contact}
        onAdminToggle={handleOpenAdminTab}
      />
    </div>
  );
}

export default App;

