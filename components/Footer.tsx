
import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Github, Linkedin, MessageCircle } from 'lucide-react';
import { NAVIGATION } from '../constants';

const Footer: React.FC = () => {
  const discordLink = "https://discord.gg/7bjGq8FYQp";
  const logoUrl = "https://svjnoklzoifrktnjcygb.supabase.co/storage/v1/object/public/artifacts/logos/solocloudlogo.png";

  return (
    <footer className="dark:bg-black bg-neutral-slate border-t border-white/5 pt-20 pb-10 px-6 transition-colors">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
        <div className="col-span-2 lg:col-span-1 text-center lg:text-left">
          <Link to="/" className="flex items-center gap-2 mb-6 justify-center lg:justify-start group">
            <img 
              src={logoUrl} 
              alt="SoloCloud Logo" 
              className="w-8 h-8 object-contain group-hover:scale-110 transition-transform drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]" 
            />
            <span className="text-xl font-bold tracking-tight dark:text-white text-neutral-dark">Solo<span className="text-brand-cyan text-glow-cyan">Cloud</span></span>
          </Link>
          <p className="text-sm text-gray-400 leading-relaxed mb-6 max-w-xs mx-auto lg:mx-0">
            High-performance cloud hosting provider architected for reliability, speed, and community-driven growth.
          </p>
          <div className="flex gap-4 justify-center lg:justify-start">
            <a href="#" className="p-2 glass-panel rounded-lg hover:text-brand-cyan transition-all"><Twitter className="w-5 h-5" /></a>
            <a href={discordLink} target="_blank" rel="noopener noreferrer" className="p-2 glass-panel rounded-lg hover:text-brand-cyan transition-all"><MessageCircle className="w-5 h-5" /></a>
            <a href="#" className="p-2 glass-panel rounded-lg hover:text-brand-cyan transition-all"><Github className="w-5 h-5" /></a>
            <a href="#" className="p-2 glass-panel rounded-lg hover:text-brand-cyan transition-all"><Linkedin className="w-5 h-5" /></a>
          </div>
        </div>

        {/* ... existing links columns ... */}
        <div>
          <h4 className="font-bold mb-6 dark:text-white text-neutral-dark">Products</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            {NAVIGATION.products.map(p => (
              <li key={p.name}><Link to={p.href} className="hover:text-brand-cyan transition-colors">{p.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 dark:text-white text-neutral-dark">Resources</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link to="/docs" className="hover:text-brand-cyan transition-colors">Documentation</Link></li>
            <li><a href="#" className="hover:text-brand-cyan transition-colors">API Reference</a></li>
            <li><Link to="/status" className="hover:text-brand-cyan transition-colors">System Status</Link></li>
            <li><a href="#" className="hover:text-brand-cyan transition-colors">Blog</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 dark:text-white text-neutral-dark">Company</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            {NAVIGATION.company.map(c => (
              <li key={c.name}><Link to={c.href} className="hover:text-brand-cyan transition-colors">{c.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 dark:text-white text-neutral-dark">Legal</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            {NAVIGATION.legal.map(l => (
              <li key={l.name}><Link to={l.href} className="hover:text-brand-cyan transition-colors">{l.name}</Link></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-white/5 text-xs text-gray-500">
        <p>&copy; 2026 SoloCloud Hosting. All rights reserved.</p>
        <div className="flex flex-wrap justify-center gap-8">
          <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-brand-cyan glow-cyan"></div> ISO 27001 Certified</span>
          <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-brand-cyan glow-cyan"></div> SOC 2 Type II</span>
          <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-brand-cyan glow-cyan"></div> GDPR Compliant</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
