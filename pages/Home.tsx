
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Globe, Zap, Cpu, Database } from 'lucide-react';
import { FEATURES, LOCATIONS } from '../constants';
import InfrastructureMap from '../components/InfrastructureMap';

const Home: React.FC = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-95 -z-10"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle,rgba(6,182,212,0.12)_0%,transparent_60%)] -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left reveal active">
            <h1 className="text-4xl md:text-7xl font-bold leading-tight mb-6 dark:text-white text-neutral-dark animate-in slide-in-from-bottom duration-1000">
              High-Performance Cloud <span className="text-brand-cyan text-glow-cyan">Built for Scale</span>
            </h1>
            <p className="text-xl dark:text-brand-powder/80 text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0 animate-in slide-in-from-bottom duration-1000 delay-200">
              Deploy Minecraft servers, VPS instances, and Windows RDP in seconds across global infrastructure nodes in India, Germany, and Singapore.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-in slide-in-from-bottom duration-1000 delay-300">
              <Link to="/pricing" className="px-8 py-4 bg-brand-cyan text-neutral-dark font-bold rounded-xl hover:scale-105 transition-all glow-cyan flex items-center justify-center gap-2">
                Get Started <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/pricing" className="px-8 py-4 border border-brand-cyan/30 dark:text-white text-neutral-dark hover:bg-brand-cyan/5 font-bold rounded-xl transition-all flex items-center justify-center">
                View Pricing
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:block animate-in zoom-in duration-1000 delay-500">
            <div className="absolute -inset-10 bg-brand-cyan/10 blur-[120px] rounded-full animate-pulse"></div>
            <div className="relative glass-panel rounded-2xl shadow-2xl border border-brand-cyan/20 overflow-hidden">
              <img 
                src="https://svjnoklzoifrktnjcygb.supabase.co/storage/v1/object/public/artifacts/logos/solocloudlogo.png" 
                alt="Infrastructure Preview" 
                className="w-full h-auto opacity-80 hover:opacity-100 transition-opacity"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-brand-cyan" />
        </div>
      </section>

      {/* Social Proof Stats */}
      <section className="py-24 dark:bg-black bg-white transition-colors border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-sm font-bold text-brand-cyan uppercase tracking-[0.2em] mb-16 reveal">Trusted by Thousands of Developers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { val: '15,000+', label: 'Active Servers' },
              { val: '99.99%', label: 'Uptime SLA' },
              { val: '3', label: 'Global Regions' },
              { val: '24/7', label: 'Expert Support' }
            ].map((stat, idx) => (
              <div key={stat.label} className={`text-center group reveal reveal-delay-${idx+1}`}>
                <div className="text-4xl md:text-5xl font-bold dark:text-white text-neutral-dark mb-2 group-hover:text-brand-cyan transition-colors">{stat.val}</div>
                <div className="text-sm text-gray-500 font-medium uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Infrastructure Section */}
      <section className="py-32 px-6 dark:bg-black bg-white transition-colors relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 reveal">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 dark:text-white text-neutral-dark">Global Infrastructure <span className="text-brand-cyan">Designed for Speed</span></h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">Our multi-region platform delivers low-latency connectivity across primary data center nodes with 10Gbps symmetric uplinks.</p>
          </div>
          
          <div className="reveal active mb-20">
            <InfrastructureMap />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
             {LOCATIONS.map((loc, idx) => (
               <div key={loc.id} className={`p-8 glass-panel rounded-2xl border border-brand-cyan/10 group reveal reveal-delay-${idx+1}`}>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl">{loc.flag}</span>
                    <div className="px-3 py-1 bg-brand-cyan/10 text-brand-cyan text-[10px] font-bold uppercase tracking-widest rounded-lg glow-cyan">Operational</div>
                  </div>
                  <h3 className="text-xl font-bold mb-2 dark:text-white text-neutral-dark">{loc.name}</h3>
                  <p className="text-sm text-gray-500 mb-6 leading-relaxed">Enterprise-grade hardware including AMD EPYC™ and Intel® Xeon® processors with Tier-1 network peering.</p>
                  <div className="flex items-center gap-4 text-xs font-mono">
                    <div className="flex flex-col">
                      <span className="text-gray-600 uppercase">Avg Ping</span>
                      <span className="text-brand-cyan font-bold">{loc.basePing}ms</span>
                    </div>
                    <div className="w-px h-6 bg-white/5"></div>
                    <div className="flex flex-col">
                      <span className="text-gray-600 uppercase">Uptime</span>
                      <span className="text-brand-cyan font-bold">99.99%</span>
                    </div>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-32 dark:bg-neutral-dark bg-neutral-slate/50 transition-colors relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-20 reveal">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 dark:text-white text-neutral-dark">Platform Foundations</h2>
            <p className="text-lg text-gray-400">SoloCloud is built on four core pillars that prioritize your performance and trust.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((f, idx) => (
              <div key={f.title} className={`p-8 glass-panel rounded-2xl group reveal reveal-delay-${idx+1}`}>
                <div className="w-12 h-12 mb-6 flex items-center justify-center bg-brand-cyan/10 text-brand-cyan rounded-xl group-hover:scale-110 transition-transform glow-cyan">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 dark:text-white text-neutral-dark">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto glass-panel dark:bg-black/40 border border-brand-cyan/20 p-12 md:p-20 rounded-[2.5rem] text-center shadow-2xl relative overflow-hidden reveal">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-cyan to-transparent"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-brand-cyan/5 blur-[120px] rounded-full"></div>
          
          <h2 className="text-3xl md:text-5xl font-bold mb-8 dark:text-white text-neutral-dark">Ready to Deploy Your Infrastructure?</h2>
          <p className="text-lg dark:text-brand-powder/80 text-gray-600 mb-10 max-w-2xl mx-auto">
            Experience industry-leading performance and reliability with our next-gen cloud platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/pricing" className="px-10 py-4 bg-brand-cyan text-neutral-dark font-bold rounded-xl hover:scale-105 transition-all shadow-xl glow-cyan">
              Explore Our Plans
            </Link>
            <Link to="/contact" className="px-10 py-4 border border-brand-cyan/30 dark:text-white text-neutral-dark font-bold rounded-xl hover:bg-brand-cyan/10 transition-all">
              Talk to Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
