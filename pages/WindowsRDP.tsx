
import React, { useState } from 'react';
import { Monitor, ShieldCheck, Zap, Download, Lock, Cpu, HardDrive, ArrowRight, Layers, Wifi, Clock, MousePointer2 } from 'lucide-react';
import { PRICING_TIERS, OPERATING_SYSTEMS, LOCATIONS } from '../constants';
import { useCurrency } from '../context/CurrencyContext';
import InfrastructureMap from '../components/InfrastructureMap';

const WindowsRDP: React.FC = () => {
  const [rdpType, setRdpType] = useState<'intel' | 'ryzen'>('intel');
  const { formatPrice, currency } = useCurrency();
  const discordLink = "https://discord.gg/7bjGq8FYQp";
  const currentPlans = rdpType === 'intel' ? PRICING_TIERS.rdp_intel : PRICING_TIERS.rdp_ryzen;

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 px-6 gradient-hero text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-neutral-dark/40 backdrop-blur-sm -z-10"></div>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="reveal active">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Instant Windows <span className="text-brand-cyan text-glow-cyan">Remote Desktop</span></h1>
            <p className="text-xl text-brand-powder/80 mb-10 max-w-2xl leading-relaxed">
              Pre-activated Windows Server instances with full administrator access. Experience low-latency remote desktop connectivity from any device.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#plans" className="px-10 py-4 bg-brand-cyan text-neutral-dark font-bold rounded-xl shadow-2xl glow-cyan hover:scale-105 transition-all">
                Deploy Windows RDP
              </a>
              <a href={discordLink} target="_blank" rel="noopener noreferrer" className="px-10 py-4 border border-white/20 font-bold rounded-xl hover:bg-white/10 transition-all">
                Order via Discord
              </a>
            </div>
          </div>
          <div className="hidden lg:block reveal active reveal-delay-2 relative">
             <div className="absolute -inset-20 bg-brand-cyan/20 blur-[100px] rounded-full"></div>
             <div className="relative glass-panel rounded-2xl border border-white/10 shadow-2xl overflow-hidden group">
               <img 
                 src="https://picsum.photos/800/500?random=10" 
                 alt="Windows RDP Interface" 
                 className="w-full h-auto rounded-xl opacity-80 group-hover:opacity-100 transition-opacity"
               />
             </div>
          </div>
        </div>
      </section>

      {/* Pricing Switcher */}
      <section id="plans" className="py-32 dark:bg-neutral-dark bg-white px-6 transition-colors scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 dark:text-white text-neutral-dark">Choose Your RDP Configuration</h2>
            <div className="mb-6 inline-block px-4 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-[10px] font-bold text-brand-cyan uppercase tracking-widest">
              Regional Currency: {currency}
            </div>
            <div className="max-w-xs mx-auto glass-panel p-1 rounded-2xl flex border border-white/5 shadow-xl">
              <button 
                onClick={() => setRdpType('intel')}
                className={`flex-grow py-3 px-4 rounded-xl text-xs font-bold transition-all ${rdpType === 'intel' ? 'bg-brand-cyan text-neutral-dark shadow-lg glow-cyan' : 'text-gray-500 hover:text-brand-cyan'}`}
              >
                Intel® Plans
              </button>
              <button 
                onClick={() => setRdpType('ryzen')}
                className={`flex-grow py-3 px-4 rounded-xl text-xs font-bold transition-all ${rdpType === 'ryzen' ? 'bg-brand-cyan text-neutral-dark shadow-lg glow-cyan' : 'text-gray-500 hover:text-brand-cyan'}`}
              >
                Ryzen™ 9 Plans
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {currentPlans.map((plan, idx) => (
              <div key={plan.name} className={`p-8 glass-panel rounded-2xl border border-white/5 hover:border-brand-cyan transition-all flex flex-col relative group overflow-hidden reveal reveal-delay-${(idx % 4) + 1}`}>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-3 dark:text-white text-neutral-dark">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: plan.color }}></span>
                  {plan.name} RDP
                </h3>
                <div className="mb-8">
                  <span className="text-4xl font-bold dark:text-white text-neutral-dark">{formatPrice(plan.price)}</span>
                  <span className="text-gray-500 text-sm ml-1">/mo</span>
                  <div className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest font-bold">Base: {plan.currency}{plan.price} INR</div>
                </div>
                <ul className="text-left space-y-4 mb-10 flex-grow text-sm text-gray-400">
                  <li className="flex justify-between border-b border-white/5 pb-2"><span>CPU</span> <span className="text-white font-medium">{plan.vCore} vCore</span></li>
                  <li className="flex justify-between border-b border-white/5 pb-2"><span>RAM</span> <span className="text-white font-medium">{plan.ram}</span></li>
                  <li className="flex justify-between border-b border-white/5 pb-2"><span>Storage</span> <span className="text-white font-medium">{plan.storage}</span></li>
                  <li className="flex justify-between border-b border-white/5 pb-2"><span>Traffic</span> <span className="text-white font-medium">{plan.traffic}</span></li>
                  <li className="flex justify-between pb-2"><span>DDoS Protection</span> <span className="text-brand-cyan font-bold">Included</span></li>
                </ul>
                <a 
                  href={discordLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-brand-cyan text-neutral-dark rounded-xl font-bold transition-all shadow-lg text-center glow-cyan hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  Order Now <ArrowRight size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-32 px-6 dark:bg-black bg-neutral-slate transition-colors border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl font-bold mb-4 dark:text-white text-neutral-dark">Global RDP Network</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Access your desktop from any location with real-time latency monitoring across our primary nodes.</p>
          </div>
          <div className="reveal">
            <InfrastructureMap />
          </div>
        </div>
      </section>

      {/* Access Guide */}
      <section className="py-32 px-6 bg-neutral-dark transition-colors relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-12">
          {[
            { icon: <Monitor />, title: "Native RDP Client", desc: "Use Microsoft Remote Desktop on Windows, macOS, Android, or iOS for the best native performance." },
            { icon: <MousePointer2 />, title: "Browser Access", desc: "No software? No problem. Access your RDP securely through any modern web browser using our HTML5 client." },
            { icon: <Lock />, title: "Full Admin Access", desc: "Every instance comes with full administrator rights. Install and configure your software without restrictions." }
          ].map((card, i) => (
            <div key={i} className={`p-10 glass-panel rounded-3xl border border-white/5 group reveal reveal-delay-${i+1}`}>
               <div className="w-16 h-16 bg-brand-cyan/10 rounded-2xl flex items-center justify-center mb-8 text-brand-cyan glow-cyan group-hover:scale-110 transition-transform">
                 {card.icon}
               </div>
               <h3 className="text-2xl font-bold mb-4 dark:text-white text-neutral-dark">{card.title}</h3>
               <p className="text-gray-400 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default WindowsRDP;
