
import React, { useState } from 'react';
import { PRICING_TIERS, PAYMENT_METHODS } from '../constants';
import { Check, Info, ArrowRight, Loader2 } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

const Pricing: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'minecraft' | 'vps_intel' | 'vps_ryzen' | 'rdp_intel' | 'rdp_ryzen' | 'domains'>('minecraft');
  const [isAnnual, setIsAnnual] = useState(false);
  const { formatPrice, currency, isLoading: currencyLoading } = useCurrency();
  const discordLink = "https://discord.gg/7bjGq8FYQp";

  const tabs = [
    { id: 'minecraft', label: 'Minecraft' },
    { id: 'vps_intel', label: 'Intel VPS' },
    { id: 'vps_ryzen', label: 'Ryzen VPS' },
    { id: 'rdp_intel', label: 'Intel RDP' },
    { id: 'rdp_ryzen', label: 'Ryzen RDP' },
    { id: 'domains', label: 'Domains' },
  ];

  const getCurrentPlans = () => {
    switch (activeTab) {
      case 'minecraft': return PRICING_TIERS.minecraft;
      case 'vps_intel': return PRICING_TIERS.vps_intel;
      case 'vps_ryzen': return PRICING_TIERS.vps_ryzen;
      case 'rdp_intel': return PRICING_TIERS.rdp_intel;
      case 'rdp_ryzen': return PRICING_TIERS.rdp_ryzen;
      default: return [];
    }
  };

  const plans = getCurrentPlans();

  return (
    <div className="pt-20">
      <section className="py-24 px-6 bg-neutral-dark text-center overflow-hidden">
        <div className="max-w-4xl mx-auto reveal active">
          <h1 className="text-4xl md:text-7xl font-bold mb-6">Transparent <span className="text-brand-cyan text-glow-cyan">Pricing</span></h1>
          <p className="text-gray-400 text-lg mb-8">High-performance hosting services with flexible billing and global currency support.</p>
          
          <div className="flex items-center justify-center gap-2 mb-12 text-sm text-brand-cyan">
            {currencyLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <div className="px-4 py-2 rounded-full bg-brand-cyan/5 border border-brand-cyan/10 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-cyan glow-cyan"></span>
                Local Currency Detected: <span className="font-bold">{currency}</span>
              </div>
            )}
          </div>
        </div>
        
        <div className="max-w-5xl mx-auto glass-panel p-1.5 rounded-2xl flex flex-wrap mb-12 border border-white/5 shadow-2xl reveal active reveal-delay-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-grow py-3 px-4 rounded-xl text-xs md:text-sm font-bold transition-all ${activeTab === tab.id ? 'bg-brand-cyan text-neutral-dark shadow-lg glow-cyan' : 'text-gray-500 hover:text-brand-cyan'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mb-12 inline-flex items-center gap-3 px-4 py-2 glass-panel rounded-full border border-brand-cyan/20 text-xs font-medium text-brand-cyan reveal active">
          <Info size={14} /> 
          {activeTab.includes('vps') || activeTab.includes('rdp') ? 'Enterprise DDoS protection included on all compute nodes.' : '100% Uptime SLA on all game hosting plans.'}
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-20">
           {plans.map((tier: any, idx) => {
              const basePrice = isAnnual ? tier.price * 12 * 0.8 : tier.price;
              return (
                <div key={tier.name} className={`p-8 glass-panel rounded-2xl border border-white/5 hover:border-brand-cyan transition-all flex flex-col relative group overflow-hidden reveal reveal-delay-${(idx % 4) + 1}`}>
                   <div 
                    className="absolute top-0 right-0 w-16 h-16 opacity-5 rotate-12 -mr-4 -mt-4 transition-transform group-hover:scale-125"
                    style={{ backgroundColor: tier.color, borderRadius: '50%' }}
                  ></div>
                  <h3 className="text-xl font-bold mb-4 flex items-center justify-center gap-2 dark:text-white text-neutral-dark">
                     <span className="w-2 h-2 rounded-full" style={{ backgroundColor: tier.color }}></span>
                     {tier.name}
                  </h3>
                  <div className="mb-8">
                    <span className="text-4xl font-bold dark:text-white text-neutral-dark">{formatPrice(basePrice)}</span>
                    <span className="text-gray-500 text-sm ml-1">{isAnnual ? '/year' : '/mo'}</span>
                    <div className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest font-bold">Base: {tier.currency}{tier.price} INR</div>
                  </div>
                  <ul className="text-left space-y-4 mb-10 flex-grow text-sm text-gray-400">
                    {activeTab !== 'minecraft' ? (
                      <>
                        <li className="flex justify-between border-b border-white/5 pb-2"><span>CPU</span> <span className="text-white font-medium">{tier.vCore} vCores</span></li>
                        <li className="flex justify-between border-b border-white/5 pb-2"><span>RAM</span> <span className="text-white font-medium">{tier.ram}</span></li>
                        <li className="flex justify-between border-b border-white/5 pb-2"><span>NVMe Disk</span> <span className="text-white font-medium">{tier.storage}</span></li>
                        <li className="flex justify-between pb-2"><span>Traffic</span> <span className="text-white font-medium">{tier.traffic}</span></li>
                      </>
                    ) : (
                      <>
                        <li className="flex justify-between border-b border-white/5 pb-2"><span>CPU</span> <span className="text-white font-medium">{tier.cpu}</span></li>
                        <li className="flex justify-between border-b border-white/5 pb-2"><span>RAM</span> <span className="text-white font-medium">{tier.ram}</span></li>
                        <li className="flex justify-between border-b border-white/5 pb-2"><span>NVMe Disk</span> <span className="text-white font-medium">{tier.storage}</span></li>
                        <li className="flex justify-between pb-2"><span>Ports</span> <span className="text-white font-medium">{tier.ports}</span></li>
                      </>
                    )}
                  </ul>
                  <a href={discordLink} target="_blank" rel="noopener noreferrer" className="w-full py-4 bg-brand-cyan text-neutral-dark hover:scale-[1.02] rounded-xl font-bold transition-all shadow-lg glow-cyan text-center flex items-center justify-center gap-2">
                    Order Now <ArrowRight size={16} />
                  </a>
                </div>
              );
           })}
           {activeTab === 'domains' && (
             <div className="col-span-full py-20 glass-panel rounded-3xl border border-white/5 text-center reveal">
               <h3 className="text-2xl font-bold mb-4">Domain Registration</h3>
               <p className="text-gray-400 mb-8 max-w-lg mx-auto">Register your perfect address with SoloCloud. Starting from {formatPrice(899)}/year for .com domains.</p>
               <a href={discordLink} target="_blank" rel="noopener noreferrer" className="px-10 py-4 bg-brand-cyan text-neutral-dark font-bold rounded-xl glow-cyan inline-block">Check Availability on Discord</a>
             </div>
           )}
        </div>

        {/* Global Currency Support Preview */}
        <div className="max-w-7xl mx-auto py-20 border-t border-white/5 reveal">
           <h4 className="text-2xl font-bold mb-12 dark:text-white text-neutral-dark">Supported Local & Global Gateways</h4>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {PAYMENT_METHODS.map((region, i) => (
                <div key={region.region} className={`p-6 glass-panel rounded-2xl border border-white/5 flex flex-col items-center reveal reveal-delay-${(i % 5) + 1}`}>
                  <span className="text-[10px] font-bold text-brand-cyan uppercase tracking-widest mb-6 pb-2 border-b border-white/5 w-full">{region.region}</span>
                  <div className="flex flex-wrap justify-center gap-4">
                    {region.methods.map(method => (
                      <div key={method.name} className="w-8 h-8 bg-white p-1.5 rounded-md shadow-sm hover:scale-110 transition-transform cursor-help group relative" title={method.name}>
                        <img src={method.logo} alt={method.name} className="w-full h-full object-contain" />
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black text-[8px] text-white font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none uppercase">
                          {method.name}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
