
import React from 'react';
import { PRICING_TIERS, LOCATIONS } from '../constants';
import { Shield, Zap, RefreshCw, Cpu, HardDrive, Clock, ArrowRight, Layers, Globe, Plus, Box, CheckCircle2, HelpCircle } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import InfrastructureMap from '../components/InfrastructureMap';

const MinecraftHosting: React.FC = () => {
  const { formatPrice, currency } = useCurrency();
  const discordLink = "https://discord.gg/7bjGq8FYQp";
  const logoUrl = "https://svjnoklzoifrktnjcygb.supabase.co/storage/v1/object/public/artifacts/logos/solocloudlogo.png";

  const faqs = [
    { q: "How long does setup take?", a: "Minecraft servers are provisioned instantly. You'll receive your credentials in under 60 seconds after payment." },
    { q: "Can I install my own mods?", a: "Yes! We offer full FTP access and a one-click installer for Forge, Fabric, Paper, and thousands of plugins." },
    { q: "Is DDoS protection included?", a: "Every SoloCloud server is protected by our enterprise-grade 12Tbps+ DDoS mitigation system." },
    { q: "Can I upgrade my plan later?", a: "Absolutely. You can scale your RAM or CPU resources at any time without losing any data." }
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 px-6 dark:bg-black bg-neutral-slate border-b border-white/5 overflow-hidden transition-colors">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="reveal active">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 text-brand-cyan text-xs font-bold uppercase tracking-wider mb-6 glow-cyan">
              <Zap className="w-4 h-4" /> High Performance — Global Infrastructure
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Minecraft Server <br/><span className="text-brand-cyan text-glow-cyan">Hosting for You</span></h1>
            <p className="text-lg text-gray-400 mb-10 max-w-lg">
              Low-latency hosting optimized for your region. Deploy your world on high-clock CPUs with instant provisioning and 24/7 uptime.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#plans" className="px-8 py-4 bg-brand-cyan text-neutral-dark font-bold rounded-xl hover:scale-105 transition-all glow-cyan flex items-center gap-2 group text-center">
                Choose Your Plan <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href={discordLink} target="_blank" rel="noopener noreferrer" className="px-8 py-4 border border-brand-cyan/30 dark:text-white text-neutral-dark hover:bg-brand-cyan/5 font-bold rounded-xl transition-all">
                Join Community
              </a>
            </div>
          </div>
          <div className="relative reveal active reveal-delay-2">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-brand-cyan/10 blur-[100px] rounded-full"></div>
            <div className="relative glass-panel rounded-3xl p-8 border border-brand-cyan/20 shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <img 
                    src={logoUrl} 
                    alt="SoloCloud" 
                    className="w-10 h-10 object-contain drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]" 
                  />
                  <div>
                    <div className="text-sm font-bold dark:text-white text-neutral-dark">Cloud Infrastructure</div>
                    <div className="text-[10px] text-gray-500">Service: mc-premium-node</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse glow-cyan"></div>
                  <span className="text-[10px] text-brand-cyan font-bold uppercase tracking-widest">Active</span>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Avg Node Load', val: '18%', color: 'bg-brand-cyan' },
                  { label: 'Network Throughput', val: '850 Mbps', color: 'bg-brand-sky' },
                  { label: 'Storage Health', val: '99.9%', color: 'bg-brand-powder' },
                ].map(stat => (
                  <div key={stat.label}>
                    <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                      <span>{stat.label}</span>
                      <span>{stat.val}</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className={`h-full ${stat.color} ${stat.color === 'bg-brand-cyan' ? 'glow-cyan' : ''}`} style={{ width: stat.val.includes('%') ? stat.val : '85%' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section id="plans" className="py-32 dark:bg-neutral-dark bg-white transition-colors">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="mb-16 reveal">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 dark:text-white text-neutral-dark">Choose Your Plan</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Pricing automatically adjusted to your detected region: <span className="text-brand-cyan font-bold">{currency}</span>.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {PRICING_TIERS.minecraft.map((tier, idx) => (
              <div key={tier.name} className={`flex flex-col p-8 glass-panel rounded-2xl border-glow-cyan group relative overflow-hidden reveal reveal-delay-${(idx % 4) + 1}`}>
                <div 
                  className="absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 opacity-10 rotate-12 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: tier.color, borderRadius: '50%' }}
                ></div>
                
                <h3 className="text-xl font-bold mb-2 flex items-center justify-center gap-2 dark:text-white text-neutral-dark">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: tier.color }}></span>
                  {tier.name} Plan
                </h3>
                <div className="mb-8">
                  <span className="text-4xl font-bold dark:text-white text-neutral-dark">{formatPrice(tier.price)}</span>
                  <span className="text-gray-500 font-medium ml-1">/mo</span>
                  <div className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest font-bold">Base: {tier.currency}{tier.price} INR</div>
                </div>
                
                <ul className="text-left space-y-4 mb-10 flex-grow">
                  {[
                    { icon: <Cpu className="w-4 h-4" />, label: 'CPU', val: tier.cpu },
                    { icon: <Layers className="w-4 h-4" />, label: 'RAM', val: tier.ram },
                    { icon: <HardDrive className="w-4 h-4" />, label: 'Storage', val: tier.storage },
                    { icon: <RefreshCw className="w-4 h-4" />, label: 'Backups', val: tier.backups },
                    { icon: <Globe className="w-4 h-4" />, label: 'Ports', val: tier.ports },
                    { icon: <Clock className="w-4 h-4" />, label: 'Online', val: '24/7' },
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center justify-between text-sm text-gray-400">
                      <span className="flex items-center gap-2 text-brand-cyan">{item.icon} <span className="text-gray-500">{item.label}</span></span>
                      <span className="font-bold dark:text-white text-neutral-dark">{item.val}</span>
                    </li>
                  ))}
                </ul>
                <a href={discordLink} target="_blank" rel="noopener noreferrer" className="w-full py-4 bg-brand-cyan text-neutral-dark rounded-xl font-bold hover:scale-105 transition-all shadow-lg glow-cyan text-center">
                  Order on Discord
                </a>
              </div>
            ))}
          </div>

          {/* Upgrade Card */}
          <div className="mt-12 max-w-4xl mx-auto p-8 glass-panel rounded-2xl border border-brand-cyan/20 flex flex-col md:flex-row items-center justify-between gap-6 text-left reveal">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-brand-cyan/10 rounded-2xl flex items-center justify-center shrink-0 glow-cyan">
                <Plus className="w-8 h-8 text-brand-cyan" />
              </div>
              <div>
                <h4 className="font-bold text-xl mb-1 dark:text-white text-neutral-dark">Scalable Infrastructure</h4>
                <p className="text-gray-400 text-sm">Need more resources for your growing community? Scale your plan anytime with our flexible nodes.</p>
              </div>
            </div>
            <div className="px-6 py-4 dark:bg-black bg-neutral-slate rounded-xl border border-brand-cyan/10 text-center shrink-0">
              <div className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">Starting from</div>
              <div className="text-2xl font-bold text-brand-cyan">{formatPrice(PRICING_TIERS.minecraft[0].price)}</div>
              <div className="text-[10px] text-gray-400">Monthly Billing</div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Map Section */}
      <section className="py-32 px-6 dark:bg-black bg-neutral-slate transition-colors relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 dark:text-white text-neutral-dark">Deploy Closer to Your Players</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Minimize latency by choosing the location nearest to your community. Real-time pings updated globally.</p>
          </div>
          <div className="reveal">
            <InfrastructureMap />
          </div>
          <div className="grid md:grid-cols-3 gap-8 mt-20">
            {LOCATIONS.map((loc, i) => (
              <div key={loc.id} className={`p-6 glass-panel rounded-2xl border border-white/5 reveal reveal-delay-${i+1}`}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl">{loc.flag}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse glow-cyan"></div>
                    <span className="text-[10px] font-bold text-brand-cyan uppercase tracking-widest">Active Node</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold dark:text-white text-neutral-dark mb-1">{loc.name}</h3>
                <p className="text-xs text-gray-500 mb-4">Optimized for regional routing and high-bandwidth gaming.</p>
                <div className="flex items-center justify-between py-3 border-t border-white/5">
                  <span className="text-xs text-gray-400">Avg. Player Latency</span>
                  <span className="text-sm font-mono font-bold text-brand-cyan">{loc.basePing}ms</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ & Support */}
      <section className="py-32 px-6 dark:bg-neutral-dark bg-white transition-colors">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-16 text-center dark:text-white text-neutral-dark">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="p-6 glass-panel rounded-2xl border border-white/5 reveal">
                <h3 className="font-bold mb-3 flex items-center gap-3 dark:text-white text-neutral-dark">
                  <HelpCircle className="w-5 h-5 text-brand-cyan" /> {faq.q}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed pl-8">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 text-center">
        <div className="max-w-4xl mx-auto glass-panel p-16 rounded-[3rem] border border-brand-cyan/20 shadow-2xl reveal">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 dark:text-white text-neutral-dark">Start Your Minecraft Server Today</h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto italic">Join thousands of players already hosting on SoloCloud infrastructure.</p>
          <a href="#plans" className="px-12 py-4 bg-brand-cyan text-neutral-dark font-bold rounded-xl hover:scale-105 transition-all glow-cyan inline-flex items-center gap-2">
            Get Started Now <ArrowRight size={20} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default MinecraftHosting;
