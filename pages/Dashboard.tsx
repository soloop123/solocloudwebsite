
import React from 'react';
import { Routes, Route, Link, NavLink } from 'react-router-dom';
import { LayoutDashboard, Server, Globe, CreditCard, LifeBuoy, Settings, Bell, Search, Power, Terminal, Shield, Database, Plus } from 'lucide-react';

const Dashboard: React.FC = () => {
  const logoUrl = "https://svjnoklzoifrktnjcygb.supabase.co/storage/v1/object/public/artifacts/logos/solocloudlogo.png";

  return (
    <div className="flex h-screen bg-neutral-dark text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-neutral-panel border-r border-white/5 flex flex-col p-6 hidden md:flex">
        <div className="flex items-center gap-2 mb-10">
          <img 
            src={logoUrl} 
            alt="SoloCloud Logo" 
            className="w-8 h-8 object-contain drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]" 
          />
          <span className="text-xl font-bold tracking-tight">Solo<span className="text-brand-cyan">Cloud</span></span>
        </div>

        <nav className="flex-grow space-y-1">
          {[
            { icon: <LayoutDashboard size={18} />, label: 'Dashboard', path: '/dashboard' },
            { icon: <Server size={18} />, label: 'My Servers', path: '/dashboard/servers' },
            { icon: <Globe size={18} />, label: 'Domains', path: '/dashboard/domains' },
            { icon: <CreditCard size={18} />, label: 'Billing', path: '/dashboard/billing' },
            { icon: <LifeBuoy size={18} />, label: 'Support', path: '/dashboard/support' },
            { icon: <Settings size={18} />, label: 'Settings', path: '/dashboard/settings' },
          ].map(item => (
            <NavLink
              key={item.label}
              to={item.path}
              end
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium ${
                  isActive ? 'bg-brand-cyan text-neutral-dark shadow-lg glow-cyan' : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`
              }
            >
              {item.icon} {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-cyan/20 border border-brand-cyan/30 flex items-center justify-center text-brand-cyan font-bold">JD</div>
            <div>
              <div className="text-sm font-bold">John Doe</div>
              <div className="text-xs text-gray-500">Free Tier</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-neutral-panel/50 backdrop-blur-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search resources..." 
              className="bg-neutral-dark border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-brand-cyan transition-all w-64 md:w-96"
            />
          </div>
          <div className="flex items-center gap-6">
            <button className="relative text-gray-400 hover:text-white transition-colors">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-brand-cyan rounded-full border-2 border-neutral-panel glow-cyan"></span>
            </button>
            <Link to="/create" className="px-4 py-2 bg-brand-cyan text-neutral-dark hover:scale-105 rounded-lg text-sm font-bold transition-all flex items-center gap-2 glow-cyan">
              <Plus size={18} /> New Server
            </Link>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-grow overflow-y-auto p-8 no-scrollbar">
          <Routes>
            <Route index element={<DashboardHome />} />
            <Route path="*" element={<div className="text-gray-400 text-center py-20 italic">Section coming soon...</div>} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

const DashboardHome: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold mb-1">Good Morning, John</h1>
          <p className="text-sm text-gray-500">Here's what's happening with your projects today.</p>
        </div>
        <div className="flex gap-4">
          <div className="text-right">
            <div className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Account Credit</div>
            <div className="text-xl font-bold text-brand-cyan text-glow-cyan">$42.50</div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Active Servers', val: '3', color: 'bg-brand-sky' },
          { label: 'CPU Usage (Avg)', val: '12%', color: 'bg-brand-cyan' },
          { label: 'Memory Usage', val: '4.2 GB', color: 'bg-purple-500' },
          { label: 'Est. Monthly Cost', val: '$35.00', color: 'bg-brand-cyan' }
        ].map(stat => (
          <div key={stat.label} className="glass-panel p-6 rounded-2xl border border-white/5">
            <div className="text-sm text-gray-500 mb-2">{stat.label}</div>
            <div className="text-2xl font-bold">{stat.val}</div>
            <div className="w-full bg-white/5 h-1 rounded-full mt-4 overflow-hidden">
              <div className={`h-full ${stat.color} ${stat.color.includes('cyan') ? 'glow-cyan' : ''}`} style={{ width: stat.val.includes('%') ? stat.val : '40%' }}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Active Servers List */}
      <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
        <div className="p-6 border-b border-white/5 flex justify-between items-center">
          <h2 className="font-bold flex items-center gap-2 text-brand-cyan">
            <Server size={18} /> Active Servers
          </h2>
          <button className="text-sm text-brand-cyan hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-glow-cyan">
            <thead>
              <tr className="bg-white/5 text-xs text-gray-500 uppercase tracking-widest">
                <th className="px-6 py-4 font-bold">Instance</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold">IP Address</th>
                <th className="px-6 py-4 font-bold">Resources</th>
                <th className="px-6 py-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                { name: 'Survival Realm', type: 'Minecraft', status: 'Online', ip: '192.168.1.10', cpu: '5%', ram: '2/4GB' },
                { name: 'Dev API Node', type: 'VPS', status: 'Online', ip: '144.20.55.12', cpu: '22%', ram: '1/2GB' },
                { name: 'Windows Workstation', type: 'RDP', status: 'Sleeping', ip: '202.11.8.44', cpu: '0%', ram: '0/8GB' }
              ].map(server => (
                <tr key={server.name} className="hover:bg-white/5 transition-colors text-sm group">
                  <td className="px-6 py-4">
                    <div className="font-bold group-hover:text-brand-cyan transition-colors">{server.name}</div>
                    <div className="text-xs text-gray-500">{server.type}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${server.status === 'Online' ? 'bg-brand-cyan/10 text-brand-cyan glow-cyan' : 'bg-gray-500/10 text-gray-500'}`}>
                      {server.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono text-brand-cyan/60">{server.ip}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1 w-24">
                      <div className="flex justify-between text-[10px] text-gray-500">
                        <span>CPU</span>
                        <span>{server.cpu}</span>
                      </div>
                      <div className="bg-white/10 h-1 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-cyan glow-cyan" style={{ width: server.cpu }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 hover:bg-brand-cyan/10 rounded-lg text-gray-400 hover:text-brand-cyan transition-all"><Terminal size={14} /></button>
                      <button className="p-2 hover:bg-brand-cyan/10 rounded-lg text-gray-400 hover:text-brand-cyan transition-all"><Power size={14} /></button>
                      <button className="p-2 hover:bg-brand-cyan/10 rounded-lg text-gray-400 hover:text-brand-cyan transition-all"><Settings size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Grid of secondary info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-white/5">
          <h2 className="font-bold mb-6 flex items-center gap-2 text-brand-cyan">
            <Database size={18} /> Resource Usage (24h)
          </h2>
          <div className="h-48 flex items-end gap-2 px-2">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="flex-grow bg-brand-cyan/20 rounded-t-sm relative group" style={{ height: `${Math.random() * 80 + 20}%` }}>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-brand-cyan text-neutral-dark text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity glow-cyan">
                  {Math.floor(Math.random() * 100)}%
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[10px] text-gray-500 mt-4 px-2 tracking-widest uppercase">
            <span>24h ago</span>
            <span>Now</span>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-white/5">
          <h2 className="font-bold mb-6 flex items-center gap-2 text-brand-cyan">
            <Bell size={18} /> Recent Activity
          </h2>
          <div className="space-y-6">
            {[
              { label: 'Server Rebooted', time: '2 mins ago', desc: 'Survival Realm' },
              { label: 'Backup Completed', time: '1h ago', desc: 'Dev API Node' },
              { label: 'New Ticket', time: '5h ago', desc: '#8842 - Billing' }
            ].map(activity => (
              <div key={activity.label} className="flex gap-4">
                <div className="w-1 h-8 bg-brand-cyan rounded-full mt-1 glow-cyan"></div>
                <div>
                  <div className="text-sm font-bold group-hover:text-brand-cyan transition-colors">{activity.label}</div>
                  <div className="text-[10px] text-gray-500">{activity.desc} • {activity.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
