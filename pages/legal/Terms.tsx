
import React from 'react';
import { ShieldAlert, FileText, Scale, Info } from 'lucide-react';

const Terms: React.FC = () => {
  const sections = [
    {
      title: "Acceptable Use",
      content: "Servers must not be used for illegal, harmful, or unethical activities, including hosting prohibited content, resource abuse, or hate speech. Violations will lead to suspension or termination without refunds."
    },
    {
      title: "Account Security",
      content: "Keep your account safe and secure. Any actions taken under your account are your responsibility."
    },
    {
      title: "Payments and Refunds",
      content: "Payments are required for all paid services. All sales are final, and no refunds will be issued."
    },
    {
      title: "Pricing and Negotiations",
      content: "Please avoid excessive bargaining, especially on VPS plans. Our pricing ensures quality and sustainability."
    },
    {
      title: "Service Uptime",
      content: "While we strive for 99% uptime, uninterrupted service cannot be guaranteed."
    },
    {
      title: "Data Responsibility and Backups",
      content: "You are responsible for backing up your data. Backup services are not guaranteed for free servers."
    },
    {
      title: "Account Suspension and Termination",
      content: "We reserve the right to suspend or terminate your account for violations of our terms or failure to make payments."
    },
    {
      title: "Support Policy",
      content: "We provide support for active services only. Support queries must be submitted through approved channels, and response times may vary based on the nature of the request."
    },
    {
      title: "Fraud Prevention",
      content: "We actively monitor for fraudulent activity. Any detected fraud will result in immediate termination of services."
    }
  ];

  return (
    <div className="pt-20">
      <section className="py-24 px-6 bg-neutral-dark border-b border-white/5 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-sky/10 text-brand-sky text-xs font-bold uppercase tracking-widest mb-6">
            <Scale className="w-4 h-4" /> Legal Documentation
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Terms & <span className="text-brand-sky">Conditions</span></h1>
          <p className="text-gray-400 text-lg">Please read these terms carefully before using SoloCloud services.</p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-sky/5 blur-[100px] -z-10"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-deep/5 blur-[100px] -z-10"></div>
      </section>

      <section className="py-20 px-6 bg-neutral-dark">
        <div className="max-w-4xl mx-auto">
          <div className="glass-panel p-8 md:p-12 rounded-[2rem] border border-white/5 shadow-2xl">
            <div className="flex items-center gap-3 mb-10 pb-6 border-b border-white/5">
              <FileText className="text-brand-sky w-6 h-6" />
              <h2 className="text-xl font-bold uppercase tracking-widest text-brand-powder">Terms of Service</h2>
              <span className="ml-auto text-[10px] text-gray-500 font-mono">LAST UPDATED: 2023-12-01</span>
            </div>

            <div className="space-y-12">
              {sections.map((section, index) => (
                <div key={index} className="group">
                  <div className="flex items-start gap-4">
                    <span className="text-brand-sky font-mono font-bold text-lg mt-0.5">{index + 1}.</span>
                    <div>
                      <h3 className="text-xl font-bold mb-4 text-white group-hover:text-brand-cyan transition-colors">
                        {section.title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed">
                        {section.content}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-20 p-8 rounded-2xl bg-brand-sky/5 border border-brand-sky/20 flex gap-6">
              <div className="shrink-0">
                <ShieldAlert className="text-brand-sky w-8 h-8" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-2 uppercase tracking-wide">Terms of Service Updates</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  We may revise these terms occasionally. Users will be notified of any significant updates via the dashboard or registered email address.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center text-gray-500 text-sm">
            <p>If you have any questions about these terms, please open a <span className="text-brand-sky underline cursor-pointer">Support Ticket</span>.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
