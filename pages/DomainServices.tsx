
import React from 'react';
import { Search, Globe, Shield, RefreshCw, Zap } from 'lucide-react';

const DomainServices: React.FC = () => {
  return (
    <div className="pt-20">
      <section className="py-24 px-6 bg-neutral-dark">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-8">Register Your Perfect Domain</h1>
          <div className="relative mb-12">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-500" />
            <input 
              type="text" 
              placeholder="Enter your dream domain name..." 
              className="w-full bg-neutral-panel border border-white/10 rounded-2xl py-6 pl-16 pr-40 text-lg focus:outline-none focus:border-brand-sky transition-all shadow-2xl"
            />
            <button className="absolute right-3 top-3 bottom-3 bg-brand-deep hover:bg-brand-sky text-white px-8 rounded-xl font-bold transition-all">
              Search
            </button>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            {['.com $12.99', '.net $14.99', '.org $13.99', '.io $39.99', '.cloud $8.99'].map(tld => (
              <span key={tld} className="text-sm font-bold text-brand-powder/60 px-4 py-2 glass-panel rounded-full border border-white/5">
                {tld}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 bg-neutral-panel/10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-20 text-center">Complete Domain Management</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Shield />, title: 'WHOIS Privacy', desc: 'Free WHOIS protection included with every eligible domain registration.' },
              { icon: <Zap />, title: 'DNS Management', desc: 'Manage A, MX, CNAME, and TXT records with our enterprise DNS cluster.' },
              { icon: <RefreshCw />, title: 'Auto-Renewal', desc: 'Never lose a domain again with optional automatic billing cycles.' },
              { icon: <Globe />, title: 'Domain Forwarding', desc: 'Easily redirect traffic from one domain to any URL or IP.' },
            ].map((f, i) => (
              <div key={i} className="p-8 glass-panel rounded-2xl border border-white/5">
                <div className="text-brand-cyan mb-6">{f.icon}</div>
                <h4 className="font-bold mb-4">{f.title}</h4>
                <p className="text-sm text-gray-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DomainServices;
