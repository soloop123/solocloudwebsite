
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageCircle, MapPin, Send, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import InfrastructureMap from '../components/InfrastructureMap';

const Contact: React.FC = () => {
  const discordLink = "https://discord.gg/7bjGq8FYQp";

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 px-6 bg-neutral-dark border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-cyan/5 -z-10 blur-[120px]"></div>
        <div className="max-w-7xl mx-auto text-center reveal active">
          <h1 className="text-4xl md:text-7xl font-bold mb-6">Contact <span className="text-brand-cyan text-glow-cyan">SoloCloud</span></h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Have questions about our cloud infrastructure? Our global support team is available 24/7 to help you scale your projects.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 dark:bg-black bg-white transition-colors">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Contact Form */}
            <div className="reveal active">
              <div className="glass-panel p-10 rounded-3xl border border-white/5 shadow-2xl">
                <h2 className="text-2xl font-bold mb-8 dark:text-white text-neutral-dark">Send us a Message</h2>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Full Name</label>
                      <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-brand-cyan transition-all" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
                      <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-brand-cyan transition-all" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Subject</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-brand-cyan transition-all appearance-none">
                      <option>General Inquiry</option>
                      <option>Sales & Enterprise</option>
                      <option>Technical Support</option>
                      <option>Billing Issues</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Message</label>
                    <textarea rows={5} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-brand-cyan transition-all resize-none" placeholder="How can we help you?"></textarea>
                  </div>
                  <button className="w-full py-4 bg-brand-cyan text-neutral-dark font-bold rounded-xl shadow-lg glow-cyan flex items-center justify-center gap-2 hover:scale-[1.02] transition-all">
                    Send Message <Send size={18} />
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Info & Map */}
            <div className="space-y-12 reveal active reveal-delay-2">
              <div>
                <h2 className="text-2xl font-bold mb-8 dark:text-white text-neutral-dark">Our Presence</h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    { icon: <Mail />, title: 'Email Us', val: 'support@solocloud.io', sub: 'Response within 4h' },
                    { icon: <MessageCircle />, title: 'Discord', val: 'Join Community', sub: 'Real-time help', link: discordLink },
                    { icon: <ShieldCheck />, title: 'Abuse Desk', val: 'abuse@solocloud.io', sub: 'Security reporting' },
                    { icon: <Clock />, title: 'Availability', val: '24/7/365', sub: 'Always monitoring' }
                  ].map((item, i) => (
                    <div key={i} className="p-6 glass-panel rounded-2xl border border-white/5 group hover:border-brand-cyan/30 transition-all">
                      <div className="w-10 h-10 bg-brand-cyan/10 rounded-xl flex items-center justify-center text-brand-cyan mb-4 group-hover:scale-110 transition-transform glow-cyan">
                        {item.icon}
                      </div>
                      <h4 className="font-bold text-sm mb-1 dark:text-white text-neutral-dark">{item.title}</h4>
                      {item.link ? (
                        <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-brand-cyan font-bold block hover:underline">{item.val}</a>
                      ) : (
                        <div className="text-gray-400 font-bold">{item.val}</div>
                      )}
                      <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mt-1">{item.sub}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Minimal Infrastructure Map as a reference */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold dark:text-white text-neutral-dark flex items-center gap-2">
                    <MapPin size={18} className="text-brand-cyan" /> Global Infrastructure
                  </h3>
                  {/* Fixed error: added Link import to allow navigation to status page */}
                  <Link to="/status" className="text-xs text-brand-cyan hover:underline font-bold">View Status Page</Link>
                </div>
                <div className="h-64 rounded-2xl overflow-hidden border border-brand-cyan/20">
                  <InfrastructureMap />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
