
import React, { useState } from 'react';
import { Cpu, HardDrive, Shield, Terminal, Globe, Zap, Database, ArrowRight, Layers, Wifi, Lock, Code, CheckCircle2 } from 'lucide-react';
import { PRICING_TIERS, OPERATING_SYSTEMS, LOCATIONS } from '../constants';
import { useCurrency } from '../context/CurrencyContext';
import InfrastructureMap from '../components/InfrastructureMap';

const VPSHosting: React.FC = () => {
  const [vpsType, setVpsType] = useState<'intel' | 'ryzen'>('intel');
  const { formatPrice, currency } = useCurrency();
  const discordLink = "https://discord.gg/7bjGq8FYQp";

  const currentPlans = vpsType === 'intel' ? PRICING_TIERS.vps_intel : PRICING_TIERS.vps_ryzen;

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 px-6 bg-neutral-dark border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-deep/5 -z-10 blur-[120px]"></div>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="reveal active">
            <h1 className="text-4xl md:text-7xl font-bold mb-6">Powerful VPS <span className="text-brand-cyan text-glow-cyan">for Any Workload</span></h1>
            <p className="text-lg text-gray-400 mb-10 max-w-xl leading-relaxed">
              Deploy high-performance VPS instances in seconds with full root access, NVMe storage, and dedicated resources. Architected for speed and developer freedom.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#plans" className="px-8 py-4 bg-brand-cyan text-neutral-dark font-bold rounded-xl hover:scale-105 transition-all shadow-xl glow-cyan flex items-center gap-2">
                Launch Your VPS <ArrowRight size={18} />
              </a>
              <a href={discordLink} target="_blank" rel="noopener noreferrer" className="px-8 py-4 border border-white/10 font-bold rounded-xl hover:bg-white/5 transition-all">
                Order via Discord
              </a>
            </div>
          </div>
          <div className="hidden lg:block reveal active reveal-delay-2">
            <div className="bg-[#0a0a0a] rounded-2xl border border-white/10 shadow-2xl p-1 overflow-hidden">
              <div className="bg-neutral-dark p-4 border-b border-white/5 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="text-[10px] text-gray-500 font-mono ml-4 tracking-widest">root@solocloud:~</div>
              </div>
              <div className="p-6 font-mono text-sm space-y-2 h-[400px]">
                <div className="text-brand-cyan">$ provision vps --region mumbai --plan core</div>
                <div className="text-gray-500">Initializing infrastructure deployment... [DONE]</div>
                <div className="text-gray-500">Allocating NVMe storage (50GB)... [DONE]</div>
                <div className="text-gray-500">Installing Ubuntu 22.04 LTS... [DONE]</div>
                <div className="text-brand-cyan">$ curl -s https://status.solocloud.io</div>
                <div className="text-green-500">{"{ \"status\": \"online\", \"uptime\": \"99.99%\", \"latencies\": { \"mumbai\": \"18ms\" } }"}</div>
                <div className="text-brand-cyan animate-pulse">$ _</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Switcher */}
      <section id="plans" className="py-32 dark:bg-neutral-dark bg-white px-6 transition-colors scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 dark:text-white text-neutral-dark">Transparent VPS Pricing</h2>
            <div className="mb-6 inline-block px-4 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-[10px] font-bold text-brand-cyan uppercase tracking-widest">
              Localized Pricing: {currency}
            </div>
            <div className="max-w-xs mx-auto glass-panel p-1 rounded-2xl flex border border-white/5 shadow-xl">
              <button 
                onClick={() => setVpsType('intel')}
                className={`flex-grow py-3 px-4 rounded-xl text-xs font-bold transition-all ${vpsType === 'intel' ? 'bg-brand-cyan text-neutral-dark shadow-lg glow-cyan' : 'text-gray-500 hover:text-brand-cyan'}`}
              >
                Intel® Scalable
              </button>
              <button 
                onClick={() => setVpsType('ryzen')}
                className={`flex-grow py-3 px-4 rounded-xl text-xs font-bold transition-all ${vpsType === 'ryzen' ? 'bg-brand-cyan text-neutral-dark shadow-lg glow-cyan' : 'text-gray-500 hover:text-brand-cyan'}`}
              >
                Ryzen™ 9
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {currentPlans.map((plan, idx) => (
              <div key={plan.name} className={`p-8 glass-panel rounded-2xl border border-white/5 hover:border-brand-cyan transition-all flex flex-col relative group overflow-hidden reveal reveal-delay-${(idx % 4) + 1}`}>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: plan.color }}></span>
                  {plan.name}
                </h3>
                <div className="mb-8">
                  <span className="text-4xl font-bold dark:text-white text-neutral-dark">{formatPrice(plan.price)}</span>
                  <span className="text-gray-500 text-sm ml-1">/mo</span>
                  <div className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest font-bold">Base: {plan.currency}{plan.price} INR</div>
                </div>
                <ul className="text-left space-y-4 mb-10 flex-grow text-sm text-gray-400">
                  <li className="flex justify-between border-b border-white/5 pb-2"><span>CPU</span> <span className="text-white font-medium">{plan.vCore} vCores</span></li>
                  <li className="flex justify-between border-b border-white/5 pb-2"><span>RAM</span> <span className="text-white font-medium">{plan.ram}</span></li>
                  <li className="flex justify-between border-b border-white/5 pb-2"><span>Storage</span> <span className="text-white font-medium">{plan.storage}</span></li>
                  <li className="flex justify-between border-b border-white/5 pb-2"><span>Traffic</span> <span className="text-white font-medium">{plan.traffic}</span></li>
                  <li className="flex justify-between pb-2"><span>DDoS Protection</span> <span className="text-brand-cyan font-bold">Included</span></li>
                </ul>
                <a 
                  href={discordLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-brand-cyan text-neutral-dark rounded-xl font-bold transition-all shadow-lg text-center glow-cyan hover:scale-[1.02]"
                >
                  Deploy Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section className="py-32 px-6 dark:bg-black bg-neutral-slate transition-colors border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl font-bold mb-4 dark:text-white text-neutral-dark">Enterprise Infrastructure Map</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Deployed across Tier-3 data centers for maximum redundancy and multi-homed network connectivity.</p>
          </div>
          <div className="reveal">
            <InfrastructureMap />
          </div>
        </div>
      </section>

      {/* OS Grid Section */}
      <section className="py-32 px-6 bg-neutral-dark transition-colors">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-20 text-center dark:text-white text-neutral-dark reveal">Automated OS Deployment</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {OPERATING_SYSTEMS.map((os, i) => (
              <div key={os.name} className={`p-8 glass-panel rounded-2xl border border-white/5 text-center group reveal reveal-delay-${i+1}`}>
                <img src={os.logo} alt={os.name} className="h-12 mx-auto mb-6 grayscale group-hover:grayscale-0 transition-all group-hover:scale-110" />
                <h4 className="font-bold mb-2 dark:text-white text-neutral-dark">{os.name}</h4>
                <p className="text-xs text-gray-500">{os.versions.length} Versions Available</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 px-6 dark:bg-neutral-dark bg-white transition-colors border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: <Shield className="text-brand-cyan" />, title: "Full Root Access", desc: "Complete control over your instance. Install any application, configure any setting, and manage your own firewall." },
              { icon: <Zap className="text-brand-cyan" />, title: "NVMe SSD Performance", desc: "Up to 10x faster than traditional SSDs. Experience blistering fast disk I/O for your databases and apps." },
              { icon: <Globe className="text-brand-cyan" />, title: "Dedicated Resources", desc: "No overselling. Your CPU, RAM, and Storage are dedicated exclusively to your VPS instance." }
            ].map((f, i) => (
              <div key={i} className={`p-10 glass-panel rounded-[2rem] border border-white/5 group reveal reveal-delay-${i+1}`}>
                <div className="w-14 h-14 bg-brand-cyan/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform glow-cyan">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 dark:text-white text-neutral-dark">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default VPSHosting;
