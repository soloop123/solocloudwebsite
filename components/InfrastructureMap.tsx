
import React, { useState, useEffect } from 'react';
import { LOCATIONS } from '../constants';
import { MapPin, ArrowRight, Globe, Activity, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const InfrastructureMap: React.FC = () => {
  const [pings, setPings] = useState<Record<string, number>>(
    Object.fromEntries(LOCATIONS.map(l => [l.id, l.basePing]))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setPings(prev => {
        const next = { ...prev };
        LOCATIONS.forEach(l => {
          // Jitter ping by +/- 2ms to simulate real-time network fluctuations
          const jitter = Math.floor(Math.random() * 5) - 2;
          next[l.id] = Math.max(l.basePing, prev[l.id] + jitter);
        });
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full aspect-[16/9] md:aspect-[21/9] bg-[#020617] rounded-3xl border border-brand-cyan/20 overflow-hidden group shadow-[0_0_50px_rgba(6,182,212,0.1)]">
      {/* Dynamic Background Scanning Grid */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #06B6D4 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>
      
      {/* Moving Scanline Effect */}
      <div className="absolute inset-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-cyan/20 to-transparent top-0 animate-[scan_8s_linear_infinite] pointer-events-none"></div>

      {/* High-Fidelity World Map SVG */}
      <div className="absolute inset-0 flex items-center justify-center p-8 opacity-40">
        <svg viewBox="0 0 1000 490" className="w-full h-full fill-brand-cyan/10 stroke-brand-cyan/30 stroke-[0.5]">
          {/* Simplified High-Quality Map Path (Conceptual Representation of Continents) */}
          <path d="M141.5,145.5c-4,3-6,7-10,10s-10,4-15,6s-10,1-15,0s-10-3-15-6s-8-7-10-10s-2-8,0-12s5-7,10-10s10-4,15-6s10-1,15,0s10,3,15,6s8,7,10,10S145.5,141.5,141.5,145.5z" />
          <path d="M430,80c10,2,20,8,25,18s5,22-2,32s-18,15-28,15s-20-4-28-12s-12-18-12-28s4-20,12-28S420,78,430,80z" />
          <path d="M780,120c15,5,25,18,28,33s-2,30-15,40s-28,12-42,8s-25-15-28-30s2-30,15-40S765,115,780,120z" />
          <path d="M280,320c8,15,5,33-8,45s-30,18-45,12s-25-22-22-38s15-30,30-35S272,305,280,320z" />
          <path d="M750,350c12,2,22,10,28,22s5,25-2,35s-20,15-32,15s-22-4-32-12s-12-22-12-35s4-22,12-32S738,348,750,350z" />
          {/* Detailed background path for "World Texture" */}
          <path className="fill-brand-cyan/5" d="M100,200 L150,180 L200,190 L250,220 L230,260 L180,280 L120,250 Z M400,150 L480,130 L550,160 L580,220 L520,260 L440,240 Z M700,100 L800,90 L880,140 L850,210 L780,230 L720,180 Z M300,350 L380,330 L450,360 L420,420 L340,430 Z M650,300 L750,280 L820,330 L790,400 L680,410 Z" />
        </svg>
      </div>

      {/* Nodes */}
      {LOCATIONS.map((node) => (
        <div 
          key={node.id} 
          className="absolute group/node z-20" 
          style={{ left: node.x, top: node.y }}
        >
          {/* Multi-layered Radar Pulse */}
          <div className="absolute -inset-8 bg-brand-cyan/5 rounded-full animate-ping opacity-30"></div>
          <div className="absolute -inset-4 bg-brand-cyan/10 rounded-full animate-pulse opacity-40"></div>
          
          {/* Futuristic Node Marker */}
          <div className="relative cursor-pointer transition-all duration-500 group-hover/node:scale-110">
            <div className="w-5 h-5 bg-neutral-dark rounded-full border border-brand-cyan/50 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.6)]">
              <div className="w-2 h-2 bg-brand-cyan rounded-full animate-pulse shadow-[0_0_10px_#06B6D4]"></div>
            </div>
            
            {/* Coordinate Crosshairs on Hover */}
            <div className="absolute -inset-4 border border-brand-cyan/20 rounded-full scale-0 group-hover/node:scale-100 transition-transform duration-500 opacity-0 group-hover/node:opacity-100"></div>
          </div>

          {/* Floating Data Badge */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none whitespace-nowrap">
            <div className="flex flex-col items-center gap-1 group-hover/node:translate-y-[-4px] transition-transform duration-500">
               <div className="px-3 py-1 bg-[#0f172a]/90 backdrop-blur-xl border border-brand-cyan/40 rounded-full shadow-2xl flex items-center gap-2 group-hover/node:border-brand-cyan transition-colors">
                  <span className="text-[9px] font-black text-white/50 tracking-widest uppercase">{node.id}</span>
                  <div className="w-[1px] h-3 bg-brand-cyan/20"></div>
                  <span className="text-xs font-mono font-bold text-brand-cyan tracking-tighter drop-shadow-[0_0_8px_rgba(6,182,212,0.4)]">
                    {pings[node.id]}ms
                  </span>
               </div>
               
               {/* Detailed Tooltip */}
               <div className="mt-3 p-5 bg-[#0f172a]/95 backdrop-blur-2xl rounded-2xl border border-brand-cyan/20 opacity-0 group-hover/node:opacity-100 transition-all duration-300 translate-y-2 group-hover/node:translate-y-0 shadow-[0_20px_50px_rgba(0,0,0,0.5)] min-w-[220px]">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl drop-shadow-lg">{node.flag}</span>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white">{node.name}</span>
                      <span className="text-[9px] text-brand-cyan font-bold uppercase tracking-widest">Primary Infrastructure Node</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-5">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-gray-400 flex items-center gap-1.5"><Activity size={10} /> Node Load</span>
                      <span className="text-brand-cyan font-bold">14.2%</span>
                    </div>
                    <div className="w-full h-1.5 bg-brand-cyan/10 rounded-full overflow-hidden">
                      <div className="w-[14%] h-full bg-brand-cyan glow-cyan animate-pulse"></div>
                    </div>
                    
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-gray-400 flex items-center gap-1.5"><Shield size={10} /> DDoS Filter</span>
                      <span className="text-green-500 font-bold uppercase">Active</span>
                    </div>
                  </div>

                  <Link to="/pricing" className="group/btn w-full py-2.5 bg-brand-cyan/10 hover:bg-brand-cyan border border-brand-cyan/30 hover:border-brand-cyan rounded-xl text-[11px] font-bold text-brand-cyan hover:text-neutral-dark flex items-center justify-center gap-2 transition-all">
                    Deploy to this Region <ArrowRight size={12} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
               </div>
            </div>
          </div>
        </div>
      ))}

      {/* Global Status Overlay */}
      <div className="absolute top-8 left-8 p-6 glass-panel rounded-2xl border border-brand-cyan/20 hidden md:block animate-in fade-in slide-in-from-left duration-700">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative">
            <Globe size={18} className="text-brand-cyan animate-spin-slow" />
            <div className="absolute inset-0 bg-brand-cyan/20 blur-md rounded-full"></div>
          </div>
          <h3 className="text-sm font-bold text-white tracking-tight">Global Network Status</h3>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-8">
            <div className="flex items-center gap-2.5">
              <div className="w-2 h-2 rounded-full bg-brand-cyan glow-cyan animate-pulse"></div>
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Backbone Connectivity</span>
            </div>
            <span className="text-[10px] font-mono text-brand-cyan font-bold">100%</span>
          </div>
          <div className="flex items-center justify-between gap-8">
            <div className="flex items-center gap-2.5">
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Security Clusters</span>
            </div>
            <span className="text-[10px] font-mono text-green-500 font-bold">Active</span>
          </div>
        </div>
        
        <div className="mt-6 pt-4 border-t border-brand-cyan/10">
          <div className="text-[9px] text-gray-500 font-mono uppercase">System Time (UTC)</div>
          <div className="text-xs font-mono font-bold text-white/80">{new Date().toISOString().split('T')[1].split('.')[0]}</div>
        </div>
      </div>

      {/* Bottom Information Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-neutral-dark/80 backdrop-blur-md border-t border-brand-cyan/10 px-8 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
         <div className="flex items-center gap-6">
           <div className="text-[9px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan"></div>
             Direct Peering: 1,200+
           </div>
           <div className="text-[9px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan"></div>
             Capacity: 12.5 Tbps
           </div>
         </div>
         <div className="text-[9px] font-mono text-brand-cyan animate-pulse">
           LIVE NETWORK FEED // SECURE PACKET TRANSMISSION ACTIVE
         </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          from { top: -10%; }
          to { top: 110%; }
        }
        .animate-spin-slow {
          animation: spin 12s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}} />
    </div>
  );
};

export default InfrastructureMap;
