
import React, { useState } from 'react';
import { User, Building, ArrowRight, CheckCircle2, Globe, ShieldCheck, CreditCard, ChevronRight } from 'lucide-react';

const Register: React.FC = () => {
  const [enrollType, setEnrollType] = useState<'individual' | 'college' | null>(null);

  const benefits = [
    "Industrial Grade Global Certifications",
    "Real-World Fortune 500 Project Access",
    "Direct Placement Referral Network",
    "24/7 AI-Powered Learning Ecosystem",
    "One-on-One Career Mentorship"
  ];

  if (!enrollType) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center bg-white px-4">
        <div className="max-w-5xl w-full text-center space-y-16">
          <div className="space-y-6">
            <span className="text-primary font-black uppercase tracking-[0.4em] text-xs">Access Portal</span>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.85] italic">Choose Your <br /> Pathway.</h1>
            <p className="text-slate-500 text-xl font-medium max-w-2xl mx-auto">Select the appropriate gateway to join Tecxon Technology's global innovation network.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10">
            <button 
              onClick={() => setEnrollType('individual')}
              className="group p-16 bg-slate-50 rounded-[60px] border border-slate-100 shadow-sm hover:shadow-2xl hover:bg-white transition-all duration-500 flex flex-col items-center gap-10"
            >
              <div className="w-24 h-24 bg-primary text-white rounded-[32px] flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl shadow-primary/20">
                <User size={48} />
              </div>
              <div className="space-y-3">
                <h3 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none">Self-Enrollment</h3>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">For Independent Students</p>
              </div>
              <div className="w-16 h-16 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                <ArrowRight size={24} />
              </div>
            </button>

            <button 
              onClick={() => setEnrollType('college')}
              className="group p-16 bg-slate-900 rounded-[60px] shadow-2xl hover:scale-105 transition-all duration-500 flex flex-col items-center gap-10 text-white"
            >
              <div className="w-24 h-24 bg-white text-primary rounded-[32px] flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl shadow-white/10">
                <Building size={48} />
              </div>
              <div className="space-y-3">
                <h3 className="text-4xl font-black tracking-tighter uppercase leading-none">Institutional</h3>
                <p className="text-indigo-300 font-bold uppercase tracking-widest text-xs">For Partner Colleges</p>
              </div>
              <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all">
                <ArrowRight size={24} />
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => setEnrollType(null)}
          className="mb-12 flex items-center gap-3 text-slate-400 hover:text-primary font-black text-[10px] uppercase tracking-[0.3em] transition-colors"
        >
          <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center rotate-180"><ChevronRight size={14} /></div>
          Back to Path Selection
        </button>

        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-[60px] p-10 md:p-20 shadow-xl border border-slate-100">
              <h2 className="text-5xl font-black text-slate-900 mb-12 tracking-tighter italic">
                {enrollType === 'individual' ? "Direct Access Form" : "Partner Portal Access"}
              </h2>
              <form className="space-y-10">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Full Name</label>
                    <input type="text" className="w-full px-6 py-5 rounded-2xl bg-slate-50 border border-transparent outline-none focus:bg-white focus:border-primary/20 transition-all font-bold" placeholder="E.g. Aryan Sharma" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Contact Number</label>
                    <input type="tel" className="w-full px-6 py-5 rounded-2xl bg-slate-50 border border-transparent outline-none focus:bg-white focus:border-primary/20 transition-all font-bold" placeholder="+91" />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Academic / Work Email</label>
                  <input type="email" className="w-full px-6 py-5 rounded-2xl bg-slate-50 border border-transparent outline-none focus:bg-white focus:border-primary/20 transition-all font-bold" placeholder="yourname@domain.com" />
                </div>

                {enrollType === 'college' ? (
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Unique Institutional Code</label>
                    <input type="text" className="w-full px-6 py-5 rounded-2xl bg-indigo-50 border-2 border-dashed border-indigo-100 outline-none focus:border-indigo-500 transition-all font-mono font-black" placeholder="TXN-UNIT-XXXX" />
                  </div>
                ) : (
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Specialization Track</label>
                    <select className="w-full px-6 py-5 rounded-2xl bg-slate-50 border border-transparent outline-none focus:bg-white focus:border-primary/20 transition-all font-bold appearance-none">
                      <option>MERN Stack & Full-Stack Engineering</option>
                      <option>AI, Machine Learning & Data Ops</option>
                      <option>Digital Growth & Marketing ROI</option>
                      <option>Industrial App Engineering</option>
                      <option>Cyber Security & Network Ops</option>
                    </select>
                  </div>
                )}

                <button className="w-full bg-primary text-white py-6 rounded-[30px] font-black text-xl uppercase tracking-widest shadow-2xl shadow-primary/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-3">
                  Confirm Enrollment <ArrowRight size={24} />
                </button>
                <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">Encrypted SSL Secure Registration</p>
              </form>
            </div>
          </div>

          <div className="space-y-8 lg:pt-20">
            <div className="bg-primary text-white p-12 rounded-[60px] shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
               <h4 className="text-3xl font-black mb-10 tracking-tighter">Why Choose <br />Tecxon Academy?</h4>
               <ul className="space-y-8">
                 {benefits.map((item, i) => (
                   <li key={i} className="flex items-start gap-4 text-sm font-bold opacity-90 leading-tight">
                     <CheckCircle2 size={20} className="text-indigo-400 shrink-0" />
                     {item}
                   </li>
                 ))}
               </ul>
            </div>

            <div className="bg-white p-10 rounded-[50px] border border-slate-100 shadow-sm space-y-8">
               <div className="flex items-center gap-4">
                 <ShieldCheck className="text-green-500 shrink-0" size={32} />
                 <div>
                   <h4 className="font-black text-slate-900 leading-none mb-1">ISO 9001 Certified</h4>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Academic Standard</p>
                 </div>
               </div>
               <div className="flex items-center gap-4">
                 <Globe className="text-blue-500 shrink-0" size={32} />
                 <div>
                   <h4 className="font-black text-slate-900 leading-none mb-1">MNC Verified</h4>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Endorsed by Fortune 500</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
