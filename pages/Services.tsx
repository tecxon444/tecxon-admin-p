
import React from 'react';
// Added Link import from react-router-dom
import { Link } from 'react-router-dom';
import { 
  Code, Briefcase, Award, MessageSquare, Zap, Cloud, Smartphone, 
  Database, ShieldCheck, Cpu, Terminal, Layers, Globe, Building, 
  // Added CheckCircle2 import from lucide-react
  CheckCircle2,
  Monitor, Search, Video, Palette, Printer, Server, Settings, ArrowRight, Boxes
} from 'lucide-react';

const Services: React.FC = () => {
  const serviceCategories = [
    {
      name: "IT & Software Engineering",
      icon: Terminal,
      description: "Building the digital backbone for global enterprises through custom software, web apps, and AI integrations.",
      items: ["Enterprise MERN Stack", "SaaS Platform Design", "Custom ERP/CRM Systems", "Cloud & DevOps Ops", "Native Mobile Architectures", "Secure API Ecosystems"]
    },
    {
      name: "Digital Growth & Media",
      icon: Search,
      description: "Data-driven marketing and high-end media production that transforms brands into industry icons.",
      items: ["SEO Market Dominance", "Performance Marketing", "2D/3D Animation Content", "Cinematic Media Shoots", "Social ROI Strategy", "Voice-Over & Reel Ads"]
    },
    {
      name: "Infrastructure & Security",
      icon: ShieldCheck,
      description: "Physical and network security solutions designed for absolute protection and high-performance throughput.",
      items: ["IP/DVR CCTV Systems", "HPC Lab Architecture", "Server Room Optimization", "Network Security Audits", "Hardware Asset Rentals", "Business Email Ecosystems"]
    },
    {
      name: "Printing & Brand Assets",
      icon: Printer,
      description: "Physical touchpoints of your brand, engineered with premium quality and precision.",
      items: ["Outdoor Glow Signage", "Backlit Flex Boards", "Corporate Stationery Kits", "High-End Catalog Printing", "Bespoke Corporate Gifting", "Offset & Digital Prints"]
    }
  ];

  return (
    <div className="w-full bg-white pt-24">
      {/* Services Master Header */}
      <section className="py-32 bg-slate-900 text-white relative rounded-b-[80px] md:rounded-b-[150px] overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-block px-5 py-2 bg-white/10 rounded-full text-indigo-300 font-black text-xs uppercase tracking-[0.3em] mb-8">Professional Solutions Catalog</span>
          <h1 className="text-6xl md:text-8xl font-black mb-10 leading-[0.85] tracking-tighter italic">37+ Verticals. <br /><span className="text-indigo-400">One Vision.</span></h1>
          <p className="text-xl text-indigo-100 max-w-4xl mx-auto opacity-70 leading-relaxed font-medium">
            From the deep code of neural networks to the physical signage on corporate headquarters, Tecxon Technology delivers the complete spectrum of industry-leading solutions.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {serviceCategories.map((cat, i) => (
              <div key={i} className="group p-12 md:p-20 bg-slate-50 rounded-[60px] border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-500 flex flex-col justify-between">
                <div>
                  <div className="w-24 h-24 bg-primary text-white rounded-[32px] flex items-center justify-center mb-12 shadow-xl shadow-primary/20 group-hover:rotate-6 transition-transform">
                    <cat.icon size={48} />
                  </div>
                  <h3 className="text-4xl font-black text-slate-900 mb-8 tracking-tighter uppercase leading-none">{cat.name}</h3>
                  <p className="text-lg text-slate-500 mb-12 leading-relaxed font-medium">{cat.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-10 mb-16">
                    {cat.items.map((item, j) => (
                      <div key={j} className="flex items-center gap-3 text-slate-900 font-black text-xs uppercase tracking-tight">
                        <CheckCircle2 size={16} className="text-primary" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                
                <button className="flex items-center gap-3 text-primary font-black uppercase tracking-[0.2em] text-xs group-hover:gap-5 transition-all">
                  Discuss Solution <ArrowRight size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* High-End Certification / Trust Section */}
      <section className="py-40 bg-slate-50 border-y border-slate-100 rounded-[100px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-24">
            <div className="lg:w-1/2 space-y-10">
              <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none italic">Quality Assured. <br /> Globally Verified.</h2>
              <p className="text-lg text-slate-500 leading-relaxed font-medium">
                Every line of code we write and every asset we deliver passes through a rigorous industrial verification process, ensuring global compatibility and elite performance.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-primary shadow-sm">
                    <ShieldCheck size={28} />
                  </div>
                  <span className="font-black text-[10px] uppercase tracking-widest text-slate-600">ISO 9001:2015</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-primary shadow-sm">
                    <Globe size={28} />
                  </div>
                  <span className="font-black text-[10px] uppercase tracking-widest text-slate-600">Global Standards</span>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <div className="relative p-1 bg-gradient-to-tr from-primary to-indigo-500 rounded-[60px] shadow-2xl">
                <div className="bg-white p-12 md:p-20 rounded-[59px] text-center space-y-8">
                  <div className="w-20 h-20 bg-primary rounded-full mx-auto flex items-center justify-center shadow-2xl">
                    <Award size={40} className="text-white" />
                  </div>
                  <h4 className="text-3xl font-black text-slate-900 italic">Certificate of Industrial Excellence</h4>
                  <p className="text-slate-500 font-medium">Awarded to candidates and partners who achieve peak performance in our industrial simulation modules.</p>
                  <div className="pt-10 border-t border-slate-100 flex justify-around">
                    <div className="text-center">
                      <div className="text-2xl font-black text-slate-900 leading-none mb-1 underline">Aryan Sharma</div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Serial #TXN-2024</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Action CTA */}
      <section className="py-40 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-12">
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-none italic">Let's build something <br /> extraordinary together.</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/contact" className="bg-primary text-white px-12 py-5 rounded-full font-black uppercase tracking-widest text-sm shadow-2xl shadow-primary/30">Contact Headquarters</Link>
            <Link to="/register" className="bg-slate-900 text-white px-12 py-5 rounded-full font-black uppercase tracking-widest text-sm">Join Our Network</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
