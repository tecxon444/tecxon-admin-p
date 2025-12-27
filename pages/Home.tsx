
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, CheckCircle2, Laptop, BookOpen, 
  Users, Building2, GraduationCap, ShieldCheck, 
  Code, Settings, Globe, Smartphone, Database, Terminal, 
  Search, Video, Palette, Printer, Server, Monitor, 
  Star, Quote, Diamond, Award, Zap, Phone, Boxes, Cpu
} from 'lucide-react';

const Home: React.FC = () => {
  const coreServices = [
    { name: "Web Development", icon: Code },
    { name: "Software Development", icon: Terminal },
    { name: "LMS Systems", icon: BookOpen },
    { name: "Web App Dev", icon: Monitor },
    { name: "CRM Development", icon: Users },
    { name: "ERP Systems", icon: Settings },
    { name: "API Integration", icon: Zap },
    { name: "AngularJS Dev", icon: Code },
    { name: "NodeJS Dev", icon: Terminal },
    { name: ".Net Development", icon: Terminal },
    { name: "Java Website Dev", icon: Globe },
    { name: "Logo Design", icon: Palette },
    { name: "Responsive Design", icon: Smartphone },
    { name: "Ecommerce Design", icon: Smartphone },
    { name: "Ecommerce Dev", icon: Database },
    { name: "CMS Systems", icon: Database },
    { name: "WordPress Dev", icon: Globe },
    { name: "PHP Project Dev", icon: Terminal },
    { name: "Hybrid App Dev", icon: Smartphone },
    { name: "React Native Dev", icon: Smartphone },
    { name: "Mobile App Dev", icon: Smartphone },
    { name: "Blockchain Dev", icon: ShieldCheck },
    { name: "Digital Marketing", icon: Search },
    { name: "WhatsApp Marketing", icon: Video }
  ];

  return (
    <div className="w-full">
      {/* High-End Hero Section */}
      <section className="relative min-h-screen flex items-center pt-32 pb-24 overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[50%] h-full bg-slate-50 rounded-l-[100px] hidden lg:block"></div>
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-full h-[30%] bg-gradient-to-t from-slate-50 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-in slide-in-from-left duration-1000">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary font-black text-xs uppercase tracking-widest rounded-full mb-6">
                Global Technology Partner
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-8">
                Accelerating <br />
                <span className="text-primary italic">Innovation.</span> <br />
                Empowering <br />
                <span className="gradient-text">Growth.</span>
              </h1>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg font-medium">
                From full-stack digital transformations to physical infrastructure & security, TECXON TECHNOLOGY provides the foundation for tomorrow's market leaders.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-5">
                <Link to="/register" className="w-full sm:w-auto bg-primary text-white px-10 py-5 rounded-full text-lg font-black shadow-2xl shadow-primary/30 hover:scale-105 transition-all flex items-center justify-center gap-2">
                  Get Started <ArrowRight size={20} />
                </Link>
                <Link to="/services" className="w-full sm:w-auto bg-white text-slate-900 border-2 border-slate-100 px-10 py-5 rounded-full text-lg font-bold hover:bg-slate-50 transition-all">
                  Our Solutions
                </Link>
              </div>
            </div>

            <div className="relative animate-in fade-in zoom-in duration-1000 delay-300">
              <div className="relative z-10 bg-white p-4 rounded-[40px] shadow-2xl border border-slate-100 overflow-hidden transform rotate-2">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200" 
                  className="rounded-[30px] w-full object-cover aspect-video lg:aspect-square" 
                  alt="Corporate Innovation" 
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-slate-900 text-white p-10 rounded-[40px] shadow-2xl z-20 hidden xl:block max-w-[280px]">
                <div className="text-5xl font-black mb-1">37+</div>
                <p className="text-indigo-300 font-bold uppercase tracking-widest text-[10px] mb-4">Professional Verticals</p>
                <p className="text-sm opacity-70 leading-relaxed">Delivering end-to-end IT, media, and branding solutions globally.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Client Trust Bar */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-10">Strategic Industry Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-10 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
            {["ACCENTURE", "WIPRO", "TECH MAHINDRA", "GENPACT", "TCS", "ATOS", "HEXAWARE"].map(brand => (
              <span key={brand} className="text-2xl font-black text-slate-900 tracking-tighter">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Our Comprehensive Expertise (Screenshot 5-7 Style) */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tighter">Our Comprehensive Expertise</h2>
            <div className="w-24 h-2 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="space-y-12">
            {/* Category: IT & Web */}
            <div className="bg-white rounded-[50px] p-8 md:p-16 shadow-sm border border-slate-100 flex flex-col lg:flex-row gap-16 transition-all hover:shadow-2xl">
              <div className="lg:w-2/5">
                <div className="w-20 h-20 bg-primary/10 text-primary rounded-[30px] flex items-center justify-center mb-10">
                  <Monitor size={40} />
                </div>
                <h3 className="text-4xl font-black text-slate-900 mb-6 leading-tight">IT & Web Development Services</h3>
                <p className="text-lg text-slate-500 leading-relaxed mb-10 font-medium">
                  Scalable, secure, and future-proof digital architectures designed for complex business requirements.
                </p>
                <Link to="/services" className="inline-flex items-center gap-2 text-primary font-black uppercase tracking-widest text-sm hover:gap-4 transition-all">
                  Explore Full Catalog <ArrowRight size={18} />
                </Link>
              </div>
              <div className="lg:w-3/5 grid md:grid-cols-2 gap-8">
                {[
                  { title: "Web Development", desc: "Enterprise-grade responsive web applications." },
                  { title: "Mobile Engineering", desc: "Native & Cross-platform iOS/Android solutions." },
                  { title: "SaaS & ERP", desc: "Custom business management and cloud platforms." },
                  { title: "UI/UX & API", desc: "Seamless integrations and user-centric interfaces." }
                ].map((item, i) => (
                  <div key={i} className="group p-8 bg-slate-50 rounded-[35px] hover:bg-white border border-transparent hover:border-slate-100 transition-all">
                    <CheckCircle2 className="text-primary mb-6 group-hover:scale-125 transition-transform" size={24} />
                    <h4 className="text-xl font-black text-slate-900 mb-3">{item.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Category: Digital Marketing */}
            <div className="bg-slate-900 rounded-[50px] p-8 md:p-16 shadow-2xl flex flex-col lg:flex-row-reverse gap-16">
              <div className="lg:w-2/5 text-white">
                <div className="w-20 h-20 bg-white/10 text-indigo-400 rounded-[30px] flex items-center justify-center mb-10">
                  <Search size={40} />
                </div>
                <h3 className="text-4xl font-black mb-6 leading-tight">Digital Marketing & Creative</h3>
                <p className="text-lg text-indigo-100/60 leading-relaxed mb-10 font-medium">
                  Dominating search results and social landscapes through data-backed creative strategies.
                </p>
                <Link to="/services" className="inline-flex items-center gap-2 text-indigo-400 font-black uppercase tracking-widest text-sm hover:gap-4 transition-all">
                  Boost Your Brand <ArrowRight size={18} />
                </Link>
              </div>
              <div className="lg:w-3/5 grid md:grid-cols-2 gap-8">
                {[
                  { title: "SEO Dominance", desc: "Engineered to rank and convert organic traffic." },
                  { title: "Performance Ads", desc: "Meta, Google, and LinkedIn paid growth specialists." },
                  { title: "Content Strategy", desc: "Narrative-driven branding for the modern digital era." },
                  { title: "Viral Media", desc: "Short-form video and high-impact social campaigns." }
                ].map((item, i) => (
                  <div key={i} className="group p-8 bg-white/5 rounded-[35px] border border-white/5 hover:bg-white/10 transition-all">
                    <Zap className="text-indigo-400 mb-6" size={24} />
                    <h4 className="text-xl font-black text-white mb-3">{item.title}</h4>
                    <p className="text-sm text-indigo-100/50 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Concentric Design (Screenshot 11 style) */}
      <section className="py-40 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-32">
            <span className="px-6 py-2 border border-slate-200 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-8 inline-block">The Tecxon Competitive Edge</span>
            <h2 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none italic">Your Success <Diamond className="inline text-primary animate-pulse" size={60} /> <br /> is Our Mission</h2>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left Features */}
            <div className="lg:w-1/3 space-y-16">
              {[
                { title: "SECURE AI SOLUTIONS", desc: "Data privacy and ethical scaling are at our core.", icon: ShieldCheck },
                { title: "CUSTOM BUILT TECH", desc: "Bespoke solutions that fit your business like a glove.", icon: Boxes },
                { title: "ROBUST INFRA", desc: "Uptime and scalability guaranteed through 24/7 ops.", icon: Database }
              ].map((item, i) => (
                <div key={i} className="flex gap-8 group">
                  <div className="w-16 h-16 rounded-[22px] bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                    <item.icon size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-slate-900 mb-3 uppercase tracking-tight">{item.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Center Animated Core */}
            <div className="lg:w-1/3 flex items-center justify-center relative py-20">
              <div className="absolute w-[450px] h-[450px] rounded-full border border-slate-100 animate-[spin_20s_linear_infinite]"></div>
              <div className="absolute w-[350px] h-[350px] rounded-full border border-slate-200 animate-[spin_15s_linear_infinite_reverse]"></div>
              <div className="absolute w-[250px] h-[250px] rounded-full border border-primary/10 animate-[pulse_3s_ease-in-out_infinite]"></div>
              
              <div className="w-40 h-40 bg-white rounded-[40px] shadow-[0_40px_100px_rgba(46,0,143,0.4)] flex items-center justify-center z-10 border border-slate-100 transform hover:scale-110 transition-transform">
                <div className="flex flex-col items-center">
                  <span className="text-slate-900 font-black text-5xl tracking-tighter">TE</span>
                  <div className="h-1.5 w-full bg-primary mt-1 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Right Features */}
            <div className="lg:w-1/3 space-y-16 lg:text-right">
              {[
                { title: "EXPERT AI SPECIALISTS", desc: "Top-tier talent from global tech ecosystems.", icon: Cpu },
                { title: "UNMATCHED SPEED", desc: "Rapid deployment without sacrificing precision.", icon: Zap },
                { title: "BUSINESS-FOCUSED", desc: "Solutions that translate directly into ROI.", icon: Award }
              ].map((item, i) => (
                <div key={i} className="flex flex-row-reverse gap-8 group">
                  <div className="w-16 h-16 rounded-[22px] bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                    <item.icon size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-slate-900 mb-3 uppercase tracking-tight">{item.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Types of Printing & Branding (Screenshot 10 style) */}
      <section className="py-32 gradient-bg text-white relative overflow-hidden rounded-t-[100px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="animate-in fade-in duration-1000">
              <h2 className="text-6xl md:text-7xl font-black mb-10 tracking-tighter leading-none italic">All Types of <br /> Printing & Branding.</h2>
              <p className="text-xl text-indigo-100 mb-16 opacity-80 max-w-lg font-medium">From high-visibility outdoor signage to bespoke corporate gifting, we define your physical brand presence.</p>
              
              <div className="grid grid-cols-2 gap-12 border-t border-white/10 pt-16">
                <div className="space-y-6">
                  <h4 className="text-primary-foreground font-black uppercase tracking-widest text-xs py-1 px-3 bg-white/10 w-fit rounded">Flex/Vinyl & Boards</h4>
                  <ul className="space-y-4 text-sm font-bold opacity-80">
                    <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></div> Glow Sign Boards</li>
                    <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></div> Backlit Flex Displays</li>
                    <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></div> Acrylic Light Boards</li>
                    <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></div> Vinyl Lamination</li>
                  </ul>
                </div>
                <div className="space-y-6">
                  <h4 className="text-primary-foreground font-black uppercase tracking-widest text-xs py-1 px-3 bg-white/10 w-fit rounded">Offset & Stationery</h4>
                  <ul className="space-y-4 text-sm font-bold opacity-80">
                    <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></div> Premium Business Cards</li>
                    <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></div> Corporate Catalogues</li>
                    <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></div> Branded Files & Folders</li>
                    <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></div> Custom Calendars</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { name: "Offset & Digital", icon: Printer },
                { name: "Signage & Boards", icon: Building2 },
                { name: "Graphic Design", icon: Palette },
                { name: "Corporate Gifting", icon: Users }
              ].map((item, i) => (
                <div key={i} className="aspect-square bg-white/5 backdrop-blur-sm rounded-[45px] p-10 flex flex-col items-center justify-center border border-white/10 hover:bg-white/15 transition-all group">
                  <item.icon size={60} className="mb-6 text-white group-hover:scale-110 transition-transform" />
                  <span className="text-lg font-black text-center uppercase tracking-tighter leading-none">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global Placements & Stats */}
      <section className="py-40 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-8 bg-slate-50 rounded-[40px] text-center border border-slate-100 hover:shadow-xl transition-all">
                  <div className="text-6xl font-black text-primary mb-2">25K+</div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Global Alumni</p>
                </div>
                <div className="p-8 bg-slate-50 rounded-[40px] text-center border border-slate-100 mt-12 hover:shadow-xl transition-all">
                  <div className="text-6xl font-black text-primary mb-2">150+</div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">University MOUs</p>
                </div>
                <div className="p-8 bg-slate-50 rounded-[40px] text-center border border-slate-100 -mt-12 hover:shadow-xl transition-all">
                  <div className="text-6xl font-black text-primary mb-2">100%</div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Placement Promise</p>
                </div>
                <div className="p-8 bg-slate-50 rounded-[40px] text-center border border-slate-100 hover:shadow-xl transition-all">
                  <div className="text-6xl font-black text-primary mb-2">500+</div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Industry Mentors</p>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-10">
              <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-[0.9] tracking-tighter">Where Excellence <br />Meets Opportunity.</h2>
              <p className="text-lg text-slate-500 leading-relaxed font-medium">
                Our design, coding, and marketing programs attract recruiters from Fortune 500 companies. We don't just teach; we deliver ready-to-scale professionals to the world's best tech ecosystems.
              </p>
              <div className="flex gap-4">
                <Link to="/register" className="bg-primary text-white px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest shadow-2xl">View Placement Reports</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - Screenshot 13 Style */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-24">
          <h2 className="text-5xl font-black text-slate-900 mb-10 tracking-tighter">Voices of Success</h2>
          <div className="inline-flex p-1.5 bg-white rounded-full shadow-sm border border-slate-200">
            <button className="px-10 py-3 bg-primary text-white rounded-full font-black text-xs uppercase tracking-widest">For Students</button>
            <button className="px-10 py-3 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-slate-600 transition-colors">For Clients</button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
          {[
            { name: "Rudra Prtap Srivastava", role: "Web Development", img: "11", text: "My experience with Tecxon was transformative. The trainers provided practical industrial insights that college couldn't offer." },
            { name: "Nimita", role: "Android Developer", img: "32", text: "The internship helped me understand complex workflows and teamwork. Today, I'm confident in my technical and soft skills." },
            { name: "Utkarsh", role: "Cloud Engineering", img: "45", text: "I really appreciated the step-by-step approach. Even as a beginner, the mentors made sure no one was left behind." }
          ].map((item, i) => (
            <div key={i} className="bg-white p-12 rounded-[50px] shadow-sm border border-slate-100 relative group hover:-translate-y-4 transition-all duration-500">
              <Quote className="text-primary/5 absolute top-10 right-10 group-hover:text-primary/10 transition-colors" size={80} />
              <div className="flex gap-1 text-yellow-400 mb-8">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} fill="currentColor" />)}
              </div>
              <p className="text-slate-600 italic text-lg leading-relaxed mb-12 relative z-10 font-medium">"{item.text}"</p>
              <div className="flex items-center gap-5">
                <img src={`https://i.pravatar.cc/150?img=${item.img}`} className="w-14 h-14 rounded-2xl object-cover" alt="" />
                <div>
                  <h5 className="font-black text-slate-900 leading-none mb-1">{item.name}</h5>
                  <p className="text-[10px] font-bold text-primary uppercase tracking-widest">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Insights - Screenshot 14 Style */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <p className="text-sm font-black text-primary uppercase tracking-widest mb-4">Unveiling Tecxon</p>
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 leading-[0.85] tracking-tighter italic">Accelerating Growth <br /> Through Smart Innovation.</h2>
          </div>
          <button className="px-8 py-4 border-2 border-slate-100 rounded-full font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-colors">See All Insights</button>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-10">
          {[
            { cat: "Infrastructure", title: "All Solutions in One Place", img: "https://images.unsplash.com/photo-1552664730-d307ca884978" },
            { cat: "Management", title: "Revolutionizing Resource Management", img: "https://images.unsplash.com/photo-1553877522-43269d4ea984" },
            { cat: "Future Tech", title: "Beyond the Black Mirror: The AI Era", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa" }
          ].map((blog, i) => (
            <div key={i} className="group relative rounded-[50px] overflow-hidden aspect-[4/5] shadow-2xl cursor-pointer">
              <img src={blog.img} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
              <div className="absolute top-10 left-10">
                <span className="px-4 py-1.5 bg-white/20 backdrop-blur-md text-white font-black text-[10px] uppercase tracking-widest rounded-full">{blog.cat}</span>
              </div>
              <div className="absolute bottom-12 left-12 right-12">
                <h3 className="text-3xl font-black text-white mb-6 leading-tight">{blog.title}</h3>
                <div className="flex items-center gap-3 text-white font-black text-xs uppercase tracking-widest group-hover:gap-5 transition-all">
                  Read Full Insight <ArrowRight size={18} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Floating CTA Widgets */}
      <div className="fixed bottom-10 right-10 flex flex-col gap-5 z-40">
        <a href="https://wa.me/919258354874" target="_blank" rel="noreferrer" className="w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all">
          <Phone size={28} />
        </a>
        <button className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all">
          <Zap size={28} />
        </button>
      </div>
    </div>
  );
};

export default Home;
