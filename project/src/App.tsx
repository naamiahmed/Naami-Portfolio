import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ToggleState } from './types';
import { ThemeProvider } from './contexts/ThemeContext';
import { useGoogleAnalytics } from './hooks/useGoogleAnalytics';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
// import Education from './components/Education';
import Experience from './components/Experience';
// import Services from './components/Services';
import Certificates from './components/Certificates';
// import Skills from './components/Skills';
import Projects from './components/Projects';
import Blog from './components/Blog';
import Volunteering from './components/Volunteering';
import Contact from './components/Contact';
import ServicesPage from './pages/ServicesPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function HomePortfolio() {
  const [activeToggle, setActiveToggle] = useState<ToggleState>('devops');
  const { trackPageView, trackEvent } = useGoogleAnalytics();

  // Track initial page view
  useEffect(() => {
    trackPageView('Naami Ahmed - Portfolio', window.location.href);
  }, [trackPageView]);

  const handleToggle = (state: ToggleState) => {
    setActiveToggle(state);
    // Track toggle interactions
    trackEvent('toggle_section', 'navigation', state);
  };

  // Track section visibility when scrolling
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionName = entry.target.id;
            if (sectionName) {
              trackEvent('section_view', 'engagement', sectionName);
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    // Observe all sections
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [trackEvent]);

  return (
    <div className="portfolio-theme min-h-screen bg-slate-50 dark:bg-[#06111f] text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />
      <Hero />
      <About />

      {/* <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 px-4 xl:px-0"> */}
        {/* <div className="animate-fade-in-left"> */}
          {/* <Education /> */}
        {/* </div> */}
        {/* <div className="animate-fade-in-right"> */}
          <Experience />
        {/* </div> */}
      {/* </div> */}

      {/* <Services /> */}

      {/* <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 px-4 xl:px-0">
        <div className="animate-fade-in-left"> */}
          <Certificates />
        {/* </div>
        <div className="animate-fade-in-right">
          <Skills activeToggle={activeToggle} onToggle={handleToggle} />
        </div>
      </div> */}

      {/* <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 px-4 xl:px-0"> */}
        {/* <div className="animate-fade-in-left"> */}
          <Projects activeToggle={activeToggle} onToggle={handleToggle} />
        {/* </div> */}
        {/* <div className="animate-fade-in-right"> */}
          <Blog activeToggle={activeToggle} onToggle={handleToggle} />
        {/* </div> */}
      {/* </div> */}

      <Volunteering />
      <Contact />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePortfolio />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="*" element={<HomePortfolio />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;