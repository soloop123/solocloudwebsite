
import React from 'react';
import { Search, Book, Code, HelpCircle, FileText, Zap, Shield } from 'lucide-react';

const Docs: React.FC = () => {
  const categories = [
    { icon: <Zap />, name: 'Getting Started', articles: 12 },
    { icon: <Book />, name: 'Minecraft Hosting', articles: 45 },
    { icon: <Code />, name: 'VPS & API', articles: 32 },
    { icon: <Shield />, name: 'Security', articles: 8 },
    { icon: <FileText />, name: 'Billing', articles: 15 },
    { icon: <HelpCircle />, name: 'Troubleshooting', articles: 24 },
  ];

  return (
    <div className="pt-20">
      <section className="py-24 px-6 bg-neutral-dark border-b border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-8">How can we help you?</h1>
          <div className="relative mb-8">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search documentation..." 
              className="w-full bg-neutral-panel border border-white/10 rounded-2xl py-6 pl-16 pr-4 text-lg focus:outline-none focus:border-brand-sky transition-all shadow-2xl"
            />
          </div>
          <p className="text-gray-500 text-sm">Popular: <span className="text-brand-sky">Setting up SSH</span>, <span className="text-brand-sky">Mod installation</span>, <span className="text-brand-sky">DNS configuration</span></p>
        </div>
      </section>

      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-12">Browse by Category</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map(cat => (
              <div key={cat.name} className="p-8 glass-panel rounded-2xl border border-white/5 hover:border-brand-sky transition-all group cursor-pointer">
                <div className="w-12 h-12 bg-brand-deep/20 rounded-xl flex items-center justify-center text-brand-cyan mb-6 group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{cat.name}</h3>
                <p className="text-sm text-gray-500">{cat.articles} Articles</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Docs;
