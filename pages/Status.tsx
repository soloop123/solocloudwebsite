
import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Activity, 
  ShieldCheck, 
  Globe, 
  ExternalLink, 
  Zap, 
  Server, 
  LayoutDashboard, 
  Cpu, 
  Bell,
  BarChart3
} from 'lucide-react';
import InfrastructureMap from '../components/InfrastructureMap';

const Status: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const serviceCategories = [
    {
      title: "Minecraft Hosting",
      icon: <Server className="w-5 h-5 text-brand-cyan" />,
      nodes: [
        { name: 'India (Mumbai)', status: 'Operational', uptime: '99.99%', latency: '18ms' },
        { name: 'Germany (Frankfurt)', status: 'Operational', uptime: '99.98%', latency: '32ms' },
        { name: 'Singapore', status: 'Operational', uptime: '99.99%', latency: '45ms' },
        { name: 'Minecraft Panel', status: 'Operational', uptime: '100%', latency: '120ms' },
      ]
    },
    {
      title: "VPS Infrastructure",
      icon: <Cpu className="w-5 h-5 text-brand-cyan" />,
      nodes: [
        { name: 'India (Mumbai)', status: 'Operational', uptime: '99.99%', latency: '20ms' },
        { name: 'Germany (Frankfurt)', status: 'Operational', uptime: '99.99%', latency: '35ms' },
        { name: 'Singapore', status: 'Operational', uptime: '99.97%', latency: '48ms' },
        { name: 'Compute API', status: 'Operational', uptime: '100%', latency: '85ms' },
      ]
    },
    {
      title: "Windows RDP",
      icon: <LayoutDashboard className="w-5 h-5 text-brand-cyan" />,
      nodes: [
        { name: 'India (Mumbai)', status: 'Operational', uptime: '99.98%', latency: '22ms' },
        { name: 'Germany (Frankfurt)', status: 'Operational', uptime: '99.99%', latency: '38ms' },
        { name: 'Singapore', status: 'Operational', uptime: '99.99%', latency: '50ms' },
        { name: 'RDP Gateway', status: 'Operational', uptime: '100%', latency: '110ms' },
      ]
    }
  ];

  const historicalUptime = [
    { service: 'Minecraft Network', '7d': '100%', '30d': '99.99%', '90d': '99.99%', '365d': '99.95%' },
    { service: 'VPS Core Systems', '7d': '99.99%', '30d': '99.98%', '90d': '99.99%', '365d': '99.98%' },
    { service: 'Domain & DNS', '7d': '100%', '30d': '100%', '90d': '100%', '365d': '100%' },
    { service: 'API & Control Panel', '7d': '99.95%', '30d': '99.92%', '90d': '99.95%', '365d': '99.90%' },
  ];

  return (
    <div className="pt-20">
      <section className="py-24 px-6 bg-neutral-dark">
        <div className="max-w-7xl mx-auto">
          
          {/* Header & Global Banner */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 reveal active">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">System <span className="text-brand-cyan text-glow-cyan">Status</span></h1>
              <p className="text-gray-400 max-w-xl">
                Real-time performance metrics and uptime monitoring for SoloCloud's global infrastructure nodes.
              </p>
            </div>
            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-md">
              <div className="text-right">
                <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Global Time</div>
                <div className="text-lg font-mono font-bold text-white">{currentTime.toLocaleTimeString([], { hour12: false })} <span className="text-brand-cyan">UTC</span></div>
              </div>
              <div className="w-px h-10 bg-white/10"></div>
              <button className="px-6 py-2 bg-brand-cyan text-neutral-dark rounded-xl font-bold text-sm glow-cyan hover:scale-105 transition-all">
                Get Alerts
              </button>
            </div>
          </div>

          {/* Critical Outage/Status Banner */}
          <div className="glass-panel p-8 rounded-3xl border border-brand-cyan/20 flex items-center justify-between mb-16 shadow-[0_0_50px_rgba(6,182,212,0.1)] reveal active">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-brand-cyan/10 rounded-full flex items-center justify-center text-brand-cyan glow-cyan animate-pulse">
                <CheckCircle2 size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-bold">All Systems Operational</h2>
                <p className="text-gray-500 text-sm flex items-center gap-2 mt-1">
                  <Activity size={14} className="text-brand-cyan" /> 100% Connectivity across all data center nodes
                </p>
              </div>
            </div>
            <div className="hidden md:flex flex-col items-end">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Last Update</span>
              <span className="text-xs font-mono text-brand-cyan">{currentTime.toLocaleTimeString()}</span>
            </div>
          </div>

          {/* Interactive Network Map */}
          <div className="mb-24 reveal">
            <div className="flex items-center justify-between mb-8">
               <h2 className="text-2xl font-bold flex items-center gap-3">
                 <Globe className="text-brand-cyan" /> Network Operations Hub
               </h2>
               <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-500">
                 <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-brand-cyan glow-cyan animate-pulse"></div> Healthy</div>
                 <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div> Maintenance</div>
                 <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-500"></div> Outage</div>
               </div>
            </div>
            <InfrastructureMap />
          </div>

          {/* Regional Service Health Grid */}
          <div className="grid lg:grid-cols-3 gap-8 mb-24">
            {serviceCategories.map((cat, i) => (
              <div key={cat.title} className={`reveal reveal-delay-${i+1}`}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-brand-cyan/10 rounded-lg text-brand-cyan">{cat.icon}</div>
                  <h3 className="text-xl font-bold">{cat.title}</h3>
                </div>
                <div className="space-y-4">
                  {cat.nodes.map(node => (
                    <div key={node.name} className="p-5 glass-panel rounded-2xl border border-white/5 hover:border-brand-cyan/20 transition-all group">
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-sm font-bold text-white group-hover:text-brand-cyan transition-colors">{node.name}</span>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-brand-cyan uppercase tracking-widest">
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse"></div>
                          {node.status}
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex flex-col">
                          <span className="text-[9px] text-gray-600 uppercase font-bold tracking-tighter">Latency</span>
                          <span className="text-xs font-mono text-gray-400">{node.latency}</span>
                        </div>
                        <div className="flex flex-col text-right">
                          <span className="text-[9px] text-gray-600 uppercase font-bold tracking-tighter">30d Uptime</span>
                          <span className="text-xs font-mono text-gray-400">{node.uptime}</span>
                        </div>
                      </div>
                      <div className="mt-4 w-full h-1 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-cyan glow-cyan" style={{ width: '100%' }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Historical Uptime Table */}
          <div className="mb-24 reveal">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <BarChart3 className="text-brand-cyan" /> Historical Uptime
            </h2>
            <div className="glass-panel rounded-3xl border border-white/5 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-white/5 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                      <th className="px-8 py-6">Service Area</th>
                      <th className="px-8 py-6">7 Days</th>
                      <th className="px-8 py-6">30 Days</th>
                      <th className="px-8 py-6">90 Days</th>
                      <th className="px-8 py-6 text-right">365 Days</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {historicalUptime.map((row, i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors group">
                        <td className="px-8 py-5 font-bold text-sm text-white group-hover:text-brand-cyan transition-colors">{row.service}</td>
                        <td className="px-8 py-5 font-mono text-sm text-green-500">{row['7d']}</td>
                        <td className="px-8 py-5 font-mono text-sm text-green-500">{row['30d']}</td>
                        <td className="px-8 py-5 font-mono text-sm text-green-500">{row['90d']}</td>
                        <td className="px-8 py-5 font-mono text-sm text-brand-cyan text-right">{row['365d']}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 reveal">
            {/* Maintenance Schedule */}
            <div>
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <Clock className="text-brand-cyan" /> Scheduled Maintenance
              </h2>
              <div className="space-y-6">
                {[
                  { date: 'Feb 15, 2025', time: '02:00 UTC', node: 'IN-MUMBAI-01', impact: 'None (Hot Patching)' },
                  { date: 'Feb 28, 2025', time: '01:00 UTC', node: 'DE-FRANKFURT-02', impact: 'Brief 5-min interruption' },
                ].map((item, i) => (
                  <div key={i} className="p-6 glass-panel rounded-2xl border border-white/5 flex justify-between items-center group">
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-brand-cyan uppercase tracking-widest">{item.date} // {item.time}</span>
                      <h4 className="font-bold text-white group-hover:text-brand-cyan transition-colors">{item.node}</h4>
                      <p className="text-xs text-gray-500 italic">Impact: {item.impact}</p>
                    </div>
                    <button className="text-brand-cyan hover:scale-110 transition-transform">
                      <ExternalLink size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Incident History Highlights */}
            <div>
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <ShieldCheck className="text-brand-cyan" /> Recent Incidents
              </h2>
              <div className="space-y-6">
                {[
                  { title: 'Global Dashboard Latency', date: 'Jan 12, 2025', status: 'Resolved' },
                  { title: 'Network Outage (Frankfurt)', date: 'Dec 05, 2024', status: 'Resolved' },
                ].map((incident, i) => (
                  <div key={i} className="p-6 glass-panel rounded-2xl border border-white/5 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-brand-cyan opacity-20 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-bold text-white group-hover:text-brand-cyan transition-colors">{incident.title}</h4>
                      <span className="text-[10px] font-bold text-green-500 uppercase px-2 py-0.5 rounded-full bg-green-500/10">{incident.status}</span>
                    </div>
                    <div className="text-xs text-gray-500 flex items-center gap-2">
                      <Clock size={12} /> {incident.date}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <button className="text-brand-cyan text-sm font-bold uppercase tracking-widest hover:underline">View Incident Archive</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subscription CTA */}
      <section className="py-24 px-6 text-center border-t border-white/5">
        <div className="max-w-4xl mx-auto glass-panel p-16 rounded-[3rem] border border-brand-cyan/20 reveal">
          <Bell className="w-12 h-12 text-brand-cyan mx-auto mb-6 glow-cyan" />
          <h2 className="text-3xl font-bold mb-4">Never Miss an Update</h2>
          <p className="text-gray-400 mb-10 max-w-lg mx-auto leading-relaxed">
            Stay informed about platform performance and maintenance windows by subscribing to our real-time notification system.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-brand-cyan text-neutral-dark font-bold rounded-xl hover:scale-105 transition-all glow-cyan">
              Email Notifications
            </button>
            <button className="px-8 py-4 border border-brand-cyan/20 text-brand-cyan font-bold rounded-xl hover:bg-brand-cyan/5 transition-all">
              Discord Webhook
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Status;
