
import React from 'react';
import { Calendar, Rocket, Users, Shield, Globe, Award, Heart, Cpu } from 'lucide-react';

const About: React.FC = () => {
  const discordLink = "https://discord.gg/7bjGq8FYQp";
  const logoUrl = "https://svjnoklzoifrktnjcygb.supabase.co/storage/v1/object/public/artifacts/logos/solocloudlogo.png";
  const timeline = [
    {
      date: 'December 2023',
      title: 'SoloCloud Founded',
      desc: 'Founded by SoloPlayz with a vision to provide reliable, affordable, and high-performance hosting. Minecraft plans launched exclusively in India.',
      icon: <Rocket className="w-5 h-5" />,
    },
    {
      date: 'February 2024',
      title: 'First Plans Live',
      desc: 'Launched initial Minecraft server plans with competitive prices and reliable uptime for Indian users.',
      icon: <Calendar className="w-5 h-5" />,
    },
    {
      date: 'March 2024',
      title: 'Community Support Begins',
      desc: 'Started building a community of players and server owners; gathered feedback to improve services.',
      icon: <Users className="w-5 h-5" />,
    },
    {
      date: 'April 2024',
      title: 'Hardware Upgrades',
      desc: 'Upgraded servers with better CPUs and SSD storage for faster performance across nodes.',
      icon: <Cpu className="w-5 h-5" />,
    },
    {
      date: 'November 2024',
      title: 'Germany Node Added',
      desc: 'Expanded globally by introducing a Germany location for European users.',
      icon: <Globe className="w-5 h-5" />,
    },
    {
      date: 'December 2024',
      title: 'Improved Support System',
      desc: 'Implemented faster and more responsive support to help users troubleshoot issues quickly.',
      icon: <Heart className="w-5 h-5" />,
    },
    {
      date: 'January 2025',
      title: 'One Year Anniversary',
      desc: 'Celebrated 1 year of SoloCloud Hosting with continuous improvements and a growing loyal user base.',
      icon: <Award className="w-5 h-5" />,
    },
    {
      date: 'March 2025',
      title: 'VPS Hosting Services',
      desc: 'Introduced VPS hosting and unified billing services alongside Minecraft hosting.',
      icon: <Shield className="w-5 h-5" />,
    },
    {
      date: 'June 2025',
      title: 'Enterprise Grade Servers',
      desc: 'Infrastructure upgrade featuring high-frequency AMD CPUs and enhanced uptime reliability.',
      icon: <Zap className="w-5 h-5" />,
    },
    {
      date: 'August 2025',
      title: 'Community Milestones',
      desc: 'Reached 4,500+ active users globally; refined plans based on direct community feedback.',
      icon: <Users className="w-5 h-5" />,
    },
    {
      date: 'October 2025',
      title: 'Performance Plans Live',
      desc: 'Launched new Intel & Ryzen high-frequency plans across multiple global locations.',
      icon: <Rocket className="w-5 h-5" />,
    },
    {
      date: 'November 2025',
      title: 'Singapore Node Added',
      desc: 'Launched Singapore location to serve users in Asia with even faster Minecraft connectivity.',
      icon: <Globe className="w-5 h-5" />,
    },
  ];

  return (
    <div className="pt-20 overflow-x-hidden">
      {/* Hero Section */}
      <section className="py-24 px-6 gradient-hero text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-neutral-dark/60 backdrop-blur-sm -z-10"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">SoloCloud Hosting <br/><span className="text-brand-cyan italic">— Our Journey</span></h1>
          <p className="text-lg md:text-xl text-brand-powder/80 max-w-2xl mx-auto leading-relaxed">
            From a vision in late 2023 to a global infrastructure provider in 2025. This is how we built the world's most reliable gaming cloud.
          </p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-32 dark:bg-black bg-neutral-slate px-6 relative transition-colors">
        <div className="max-w-5xl mx-auto">
          <div className="relative border-l-2 border-brand-cyan/20 ml-4 md:ml-0 md:left-1/2 md:-translate-x-1/2">
            {timeline.map((item, index) => (
              <div key={index} className={`mb-16 relative flex items-center w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                {/* Dot */}
                <div className="absolute left-[-9px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-brand-cyan rounded-full border-4 dark:border-black border-neutral-slate z-20 shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>
                
                {/* Content */}
                <div className={`w-full md:w-[45%] pl-10 md:pl-0 ${index % 2 === 0 ? 'md:pl-10 text-left' : 'md:pr-10 md:text-right'}`}>
                  <div className="glass-panel p-6 rounded-2xl border-glow-cyan group">
                    <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-brand-cyan/10 text-brand-cyan mb-4 group-hover:scale-110 transition-transform ${index % 2 === 0 ? '' : 'md:ml-auto'}`}>
                      {item.icon}
                    </div>
                    <div className="text-xs font-bold text-brand-cyan uppercase tracking-widest mb-2">{item.date}</div>
                    <h3 className="text-xl font-bold mb-3 dark:text-white text-neutral-dark">{item.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder's Note */}
      <section className="py-32 px-6 dark:bg-neutral-dark bg-white transition-colors">
        <div className="max-w-4xl mx-auto">
          <div className="glass-panel p-10 md:p-16 rounded-[3rem] border border-brand-cyan/20 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-brand-cyan/5 blur-[80px] -z-10"></div>
             <div className="flex flex-col md:flex-row items-center gap-10">
                <div className="shrink-0">
                  <div className="w-24 h-24 rounded-3xl bg-brand-cyan/10 flex items-center justify-center p-4 shadow-2xl shadow-brand-cyan/30 border border-brand-cyan/30 glow-cyan">
                    <img 
                      src={logoUrl} 
                      alt="SoloCloud Logo" 
                      className="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]" 
                    />
                  </div>
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-6 italic dark:text-white text-neutral-dark">"A Note from the Founder"</h2>
                  <div className="space-y-4 text-gray-300 leading-relaxed text-lg">
                    <p>
                      It’s been an amazing 2 years of trusted hosting with SoloCloud. I started this journey with a simple vision: to create a platform where performance meets affordability without compromising on support.
                    </p>
                    <p>
                      Thanks to all our users for supporting us, we remain committed to providing high-performance and reliable hosting for gamers and creators worldwide.
                    </p>
                  </div>
                  <div className="mt-8">
                    <div className="font-bold text-brand-cyan text-xl">SoloPlayz</div>
                    <div className="text-sm text-gray-500 font-medium uppercase tracking-widest">Founder & CEO, SoloCloud</div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Footer Callout */}
      <section className="py-24 px-6 text-center dark:bg-black bg-neutral-slate border-t border-white/5 transition-colors">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-brand-cyan font-bold mb-6">
            <Award className="w-6 h-6" /> SoloCloud - Trusted Since 2023
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-8 dark:text-white text-neutral-dark">Providing Reliable Game Hosting for 2 Years</h2>
          <p className="text-gray-500 italic mb-10">Thanks For Your Support ❤️</p>
          <div className="flex justify-center gap-4">
             <a href={discordLink} target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-brand-cyan text-neutral-dark font-bold rounded-xl hover:scale-105 transition-all shadow-lg glow-cyan">
               Join Our Community
             </a>
          </div>
        </div>
      </section>
    </div>
  );
};

// Simple Zap icon helper
const Zap = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
  </svg>
);

export default About;
