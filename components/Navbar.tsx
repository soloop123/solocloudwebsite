
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X, Sun, Moon, Globe, Info, Mail } from 'lucide-react';
import { NAVIGATION } from '../constants';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(true);
  const logoUrl = "https://svjnoklzoifrktnjcygb.supabase.co/storage/v1/object/public/artifacts/logos/solocloudlogo.png";

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    if (document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };

  return (
    <header 
      className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/5 dark:border-brand-cyan/10 px-6 py-4 transition-all"
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <img 
            src={logoUrl} 
            alt="SoloCloud Logo" 
            className="w-8 h-8 object-contain group-hover:scale-110 transition-transform drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]" 
          />
          <span className="text-xl font-bold tracking-tight dark:text-white text-neutral-dark">
            Solo<span className="text-brand-cyan text-glow-cyan">Cloud</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <div className="relative">
            <button 
              className="flex items-center gap-1 text-sm font-medium dark:text-gray-300 text-gray-600 hover:text-brand-cyan transition-colors py-2"
              onMouseEnter={() => setActiveDropdown('products')}
            >
              Products <ChevronDown className="w-4 h-4" />
            </button>
            {activeDropdown === 'products' && (
              <div 
                className="absolute top-full left-0 mt-1 w-56 glass-panel rounded-xl shadow-2xl p-2 border border-brand-cyan/10 animate-in fade-in zoom-in-95 duration-200"
                onMouseEnter={() => setActiveDropdown('products')}
              >
                {NAVIGATION.products.map((item) => (
                  <Link 
                    key={item.name} 
                    to={item.href} 
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-brand-cyan/10 transition-colors text-sm dark:text-white text-neutral-dark"
                  >
                    <span className="text-brand-cyan">{item.icon}</span>
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/pricing" className="text-sm font-medium dark:text-gray-300 text-gray-600 hover:text-brand-cyan transition-colors">Pricing</Link>
          
          <div className="relative">
            <button 
              className="flex items-center gap-1 text-sm font-medium dark:text-gray-300 text-gray-600 hover:text-brand-cyan transition-colors py-2"
              onMouseEnter={() => setActiveDropdown('company')}
            >
              Company <ChevronDown className="w-4 h-4" />
            </button>
            {activeDropdown === 'company' && (
              <div 
                className="absolute top-full left-0 mt-1 w-56 glass-panel rounded-xl shadow-2xl p-2 border border-brand-cyan/10 animate-in fade-in zoom-in-95 duration-200"
                onMouseEnter={() => setActiveDropdown('company')}
              >
                <Link to="/about" className="flex items-center gap-3 p-3 rounded-lg hover:bg-brand-cyan/10 transition-colors text-sm dark:text-white text-neutral-dark">
                  <Info className="w-4 h-4 text-brand-cyan" /> About SoloCloud
                </Link>
                <Link to="/contact" className="flex items-center gap-3 p-3 rounded-lg hover:bg-brand-cyan/10 transition-colors text-sm dark:text-white text-neutral-dark">
                  <Mail className="w-4 h-4 text-brand-cyan" /> Contact Us
                </Link>
                <Link to="/status" className="flex items-center gap-3 p-3 rounded-lg hover:bg-brand-cyan/10 transition-colors text-sm dark:text-white text-neutral-dark">
                  <Globe className="w-4 h-4 text-brand-cyan" /> System Status
                </Link>
              </div>
            )}
          </div>

          <Link to="/docs" className="text-sm font-medium dark:text-gray-300 text-gray-600 hover:text-brand-cyan transition-colors">Documentation</Link>
        </nav>

        {/* Right Section: Theme Toggle + CTA */}
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-brand-cyan/10 text-brand-cyan transition-all"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <div className="hidden md:flex items-center gap-4">
            <Link to="/pricing" className="px-6 py-2.5 text-sm font-bold bg-brand-cyan text-neutral-dark hover:scale-105 rounded-xl transition-all glow-cyan">
              Get Started
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden dark:text-white text-neutral-dark" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[72px] dark:bg-neutral-dark bg-neutral-slate z-40 p-6 flex flex-col gap-8 md:hidden overflow-y-auto animate-in fade-in duration-200">
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Products</h3>
            {NAVIGATION.products.map((item) => (
              <Link key={item.name} to={item.href} className="text-lg font-semibold flex items-center gap-4 dark:text-white text-neutral-dark" onClick={() => setIsMobileMenuOpen(false)}>
                <span className="text-brand-cyan">{item.icon}</span> {item.name}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-4 border-t border-white/5 pt-8">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Company</h3>
            <Link to="/about" className="text-lg font-semibold dark:text-white text-neutral-dark" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>
            <Link to="/contact" className="text-lg font-semibold dark:text-white text-neutral-dark" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
            <Link to="/status" className="text-lg font-semibold text-brand-cyan" onClick={() => setIsMobileMenuOpen(false)}>System Status</Link>
          </div>
          <div className="flex flex-col gap-4 border-t border-white/5 pt-8">
            <Link to="/pricing" className="w-full text-center py-4 bg-brand-cyan text-neutral-dark rounded-xl font-bold glow-cyan" onClick={() => setIsMobileMenuOpen(false)}>Get Started</Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
