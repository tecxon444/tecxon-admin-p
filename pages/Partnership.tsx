
import React from 'react';
import { 
  Briefcase, CheckCircle, ChevronRight, Coins, 
  Database, ShieldCheck, TrendingUp, Users, Building, Laptop, BarChart
} from 'lucide-react';

const Partnership: React.FC = () => {
  return (
    <div className="w-full">
      {/* Page Header */}
      <section className="pt-24 pb-20 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest mb-6">
            Institutional Collaboration
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
            Strategic Partnerships for <br /><span className="text-primary underline decoration-indigo-200">Modern Universities.</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We don't just teach students; we empower colleges to become centers of industrial excellence. Partner with us to boost your placements and build a sustainable revenue stream.
          </p>
        </div>
      </section>

      {/* Benefits for Institutions */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <h2 className="text-3xl font-extrabold text-slate-900 mb-6">Why Colleges <br />Partner with Us?</h2>
              <p className="text-slate-600 mb-8">We handle everything from curriculum design to final placement assistance, allowing your faculty to focus on academic excellence.</p>
              <div className="p-6 bg-slate-900 rounded-3xl text-white">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center font-bold text-xl">150+</div>
                  <div className="text-sm font-bold opacity-80 uppercase tracking-widest">Active Partner <br />Institutions</div>
                </div>
                <p className="text-xs text-indigo-200">Join the fastest growing industry-academic network in India.</p>
              </div>
            </div>
            
            <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
              {[
                { 
                  title: "NAAC/NIRF Points", 
                  desc: "Our industrial collaborations and MOUs directly help in achieving higher accreditation scores.",
                  icon: BarChart,
                  color: "blue"
                },
                { 
                  title: "Placement Guarantee", 
                  desc: "Students undergo rigorous technical and soft-skill training, making your placement season a massive success.",
                  icon: TrendingUp,
                  color: "green"
                },
                { 
                  title: "0% Infrastructure Cost", 
                  desc: "We utilize your existing computer labs for offline sessions and our own cloud portals for remote learning.",
                  icon: Laptop,
                  color: "orange"
                },
                { 
                  title: "Revenue Sharing", 
                  desc: "Transparent commission model where the institution earns for every student enrolled.",
                  icon: Coins,
                  color: "purple"
                }
              ].map((benefit, i) => (
                <div key={i} className="p-8 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-xl transition-all group">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform bg-${benefit.color}-100 text-${benefit.color}-600`}>
                    <benefit.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{benefit.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Revenue Transparency Visual */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white rounded-[40px] shadow-2xl border border-slate-100 overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="p-12 md:p-20 bg-primary text-white">
                <h2 className="text-4xl font-extrabold mb-6">Financial Transparency</h2>
                <p className="text-indigo-100 text-lg mb-10 opacity-80">Our commission model is designed to support college development funds and infrastructure maintenance.</p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl border border-white/10">
                    <div className="w-10 h-10 bg-white text-primary rounded-xl flex items-center justify-center font-bold">20%</div>
                    <div>
                      <p className="font-bold text-lg">Direct Commission</p>
                      <p className="text-sm opacity-60 italic">Tracked via College Portal</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl border border-white/10 opacity-70">
                    <div className="w-10 h-10 bg-white/20 text-white rounded-xl flex items-center justify-center font-bold">80%</div>
                    <div>
                      <p className="font-bold text-lg">Operations & Training Cost</p>
                      <p className="text-sm opacity-60 italic">Covering Mentors, Projects & Placements</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-12 md:p-20 flex items-center justify-center bg-white">
                <div className="text-center">
                  <div className="text-6xl font-black text-slate-900 mb-4 tracking-tighter">₹2,000</div>
                  <p className="text-slate-500 font-bold uppercase tracking-widest text-sm mb-12">Earnings Per Student Enroll</p>
                  
                  <div className="bg-slate-50 p-6 rounded-3xl border border-dashed border-slate-200 inline-block text-left">
                    <h4 className="font-bold text-slate-900 mb-4">Sample Scale Projection:</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between gap-12 border-b border-slate-100 pb-2">
                        <span className="text-slate-600">500 Students</span>
                        <span className="font-extrabold text-primary">₹10 Lakhs</span>
                      </div>
                      <div className="flex justify-between gap-12 border-b border-slate-100 pb-2">
                        <span className="text-slate-600">1000 Students</span>
                        <span className="font-extrabold text-primary">₹20 Lakhs</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Onboarding Process */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 text-center mb-20">Seamless Onboarding Process</h2>
          
          <div className="grid md:grid-cols-4 gap-12 relative">
             {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-20 right-20 h-0.5 bg-slate-100 -z-10"></div>
            
            {[
              { step: "01", title: "MOU Signing", desc: "Formalize the partnership with our standard legal framework." },
              { step: "02", title: "Portal Setup", desc: "Configuration of dedicated dashboards for HODs and students." },
              { step: "03", title: "Awareness Drive", desc: "Joint workshops and demo sessions for the students." },
              { step: "04", title: "Batch Launch", desc: "Training begins in Online/Offline mode at campus." }
            ].map((item, i) => (
              <div key={i} className="text-center group">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-slate-50 shadow-xl mx-auto flex items-center justify-center mb-8 group-hover:border-primary transition-all relative">
                  <span className="text-primary font-black text-2xl">{item.step}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Form */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
            <div className="gradient-bg p-12 text-white text-center">
              <h2 className="text-4xl font-extrabold mb-4">Partner with Tecxon</h2>
              <p className="text-indigo-100 opacity-80">Empower your college with India's most transparent training system.</p>
            </div>
            <form className="p-12 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Official Name</label>
                  <input type="text" className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Designation</label>
                  <input type="text" className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="Principal / HOD / Director" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">University / College Name</label>
                <input type="text" className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="Enter Full Name of Institution" />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Work Email</label>
                  <input type="email" className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="office@university.edu" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Mobile Number</label>
                  <input type="tel" className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="+91 00000 00000" />
                </div>
              </div>
              <button className="w-full bg-primary text-white py-5 rounded-2xl font-black text-xl shadow-[0_20px_40px_rgba(46,0,143,0.2)] hover:-translate-y-1 transition-all flex items-center justify-center gap-3">
                Request Partnership MOU <ChevronRight size={24} />
              </button>
              <p className="text-center text-xs text-slate-400">By submitting, you agree to our privacy policy regarding institutional data.</p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partnership;
