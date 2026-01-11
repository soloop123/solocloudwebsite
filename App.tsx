
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import MinecraftHosting from './pages/MinecraftHosting';
import VPSHosting from './pages/VPSHosting';
import WindowsRDP from './pages/WindowsRDP';
import DomainServices from './pages/DomainServices';
import Pricing from './pages/Pricing';
import Docs from './pages/Docs';
import Status from './pages/Status';
import About from './pages/About';
import Contact from './pages/Contact';
import Terms from './pages/legal/Terms';
import { CurrencyProvider } from './context/CurrencyContext';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  useEffect(() => {
    const handleInitialLoad = () => {
      const loader = document.getElementById('preloader');
      if (loader) {
        setTimeout(() => {
          loader.classList.add('fade-out');
          setTimeout(() => {
            if (loader.parentNode) {
              loader.remove();
            }
          }, 1000);
        }, 1500);
      }
    };

    if (document.readyState === 'complete') {
      handleInitialLoad();
    } else {
      window.addEventListener('load', handleInitialLoad);
      return () => window.removeEventListener('load', handleInitialLoad);
    }
  }, []);

  return (
    <CurrencyProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <ScrollToTop />
          <Routes>
            <Route
              path="*"
              element={
                <>
                  <Navbar />
                  <main className="flex-grow animate-in fade-in duration-1000">
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/minecraft-hosting" element={<MinecraftHosting />} />
                      <Route path="/vps-hosting" element={<VPSHosting />} />
                      <Route path="/windows-rdp" element={<WindowsRDP />} />
                      <Route path="/domains" element={<DomainServices />} />
                      <Route path="/pricing" element={<Pricing />} />
                      <Route path="/docs" element={<Docs />} />
                      <Route path="/status" element={<Status />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/contact" element={<Contact />} />
                      <Route path="/legal/terms" element={<Terms />} />
                    </Routes>
                  </main>
                  <Footer />
                </>
              }
            />
          </Routes>
        </div>
      </Router>
    </CurrencyProvider>
  );
};

export default App;
