
import React from 'react';
import { Target, Eye, MapPin, Award, Users, ShieldCheck, History } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="w-full bg-white">
      {/* Hero */}
      <section className="py-24 bg-slate-50 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8">Pioneering Industry <br /><span className="text-primary">Integration in Education.</span></h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Founded with a vision to eliminate the employability gap, TECXON TECHNOLOGY has transformed from a software house into India's premier industrial training partner for universities.
          </p>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {[
              { 
                title: "Our Mission", 
                icon: Target, 
                desc: "To democratize high-end technical education and make every student industry-ready through hands-on industrial projects."
              },
              { 
                title: "Our Vision", 
                icon: Eye, 
                desc: "Empowering 1 Million students by 2028 with technical skills that secure their future in the global economy."
              },
              { 
                title: "Our Values", 
                icon: ShieldCheck, 
                desc: "Transparency, Innovation, and Excellence. We believe in providing measurable outcomes for both students and partners."
              }
            ].map((value, i) => (
              <div key={i} className="p-10 rounded-[40px] bg-slate-50 border border-slate-100 hover:-translate-y-2 transition-all">
                <div className="w-16 h-16 rounded-2xl bg-primary text-white flex items-center justify-center mb-8 shadow-xl shadow-primary/20">
                  <value.icon size={32} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl font-extrabold mb-8">Strategically Located for <br />Academic Excellence.</h2>
              <p className="text-indigo-100 opacity-80 mb-12">Our dual-presence in Dehradun and Noida allows us to serve the academic heartlands of Northern India while maintaining close ties with the corporate tech hubs.</p>
              
              <div className="space-y-8">
                <div className="flex gap-6 p-6 bg-white/5 rounded-3xl border border-white/10">
                  <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center flex-shrink-0">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Dehradun Hub</h4>
                    <p className="text-indigo-200 text-sm opacity-60">Regional Headquarters & Primary Training Excellence Center focused on technical development.</p>
                  </div>
                </div>
                <div className="flex gap-6 p-6 bg-white/5 rounded-3xl border border-white/10">
                  <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center flex-shrink-0">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Noida Corporate Office</h4>
                    <p className="text-indigo-200 text-sm opacity-60">Corporate Relations, Placement Cell & Industry Partnerships Management.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000" alt="Tecxon Office" className="rounded-[40px] shadow-2xl" />
              <div className="absolute -bottom-10 -right-10 glass p-8 rounded-3xl text-slate-900 hidden md:block">
                 <div className="flex items-center gap-4">
                  <History className="text-primary" size={32} />
                  <div>
                    <p className="text-2xl font-black">10+ Years</p>
                    <p className="text-xs font-bold uppercase tracking-widest opacity-60">Combined Legacy</p>
                  </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
