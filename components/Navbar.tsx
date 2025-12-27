
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, User, LayoutDashboard, GraduationCap, Briefcase, Globe, Info, Zap, BookOpen, Search } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Who we are', path: '/about', dropdown: [
      { name: 'Company Overview', path: '/about' },
      { name: 'Leadership', path: '/about' },
      { name: 'National Footprint', path: '/about' },
    ]},
    { name: 'What we offer', path: '/services', dropdown: [
      { name: 'IT & Web Solutions', path: '/services' },
      { name: 'Digital Marketing', path: '/services' },
      { name: 'Infrastructure & Security', path: '/services' },
      { name: 'Media & Animation', path: '/services' },
      { name: 'Printing & Branding', path: '/services' },
    ]},
    { name: 'Partnerships', path: '/partnership' },
    { name: 'Academy', path: '/services', dropdown: [
      { name: 'Internships', path: '/services' },
      { name: 'Certification Courses', path: '/services' },
      { name: 'Placement Cell', path: '/' },
    ]},
    { name: 'Resources', path: '/' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-xl py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-11 h-11 bg-primary rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                <span className="text-white font-black text-2xl">T</span>
              </div>
              <div className="flex flex-col">
                <span className={`text-xl font-black tracking-tighter leading-none ${scrolled ? 'text-slate-900' : 'text-slate-900'}`}>TECXON</span>
                <span className="text-[10px] font-bold text-primary tracking-[0.25em] leading-none">TECHNOLOGY</span>
              </div>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => (
              <div 
                key={link.name} 
                className="relative group h-full flex items-center"
                onMouseEnter={() => setActiveMenu(link.name)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <Link
                  to={link.path}
                  className={`text-[13px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                    location.pathname === link.path ? 'text-primary' : 'text-slate-600 hover:text-primary'
                  }`}
                >
                  {link.name}
                  {link.dropdown && <ChevronDown size={14} className="opacity-50" />}
                </Link>
                
                {link.dropdown && activeMenu === link.name && (
                  <div className="absolute top-full -left-4 w-64 bg-white border border-slate-100 shadow-2xl rounded-2xl py-5 mt-2 animate-in fade-in slide-in-from-top-2">
                    {link.dropdown.map((sub) => (
                      <Link 
                        key={sub.name}
                        to={sub.path} 
                        className="block px-6 py-2.5 hover:bg-slate-50 text-sm font-semibold text-slate-700 hover:text-primary transition-colors"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            <Link
              to="/register"
              className="bg-primary text-white px-7 py-3 rounded-full text-[13px] font-bold uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-105 transition-all"
            >
              Enroll Now
            </Link>
            <button className="p-2.5 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors">
              <User size={20} />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-20 bg-white z-40 px-6 py-8 space-y-4 shadow-2xl overflow-y-auto">
          {navLinks.map((link) => (
            <div key={link.name} className="space-y-2">
              <Link
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block text-lg font-black text-slate-900 border-b border-slate-50 pb-2"
              >
                {link.name}
              </Link>
              {link.dropdown && (
                <div className="pl-4 space-y-2">
                  {link.dropdown.map(sub => (
                    <Link key={sub.name} to={sub.path} onClick={() => setIsOpen(false)} className="block text-slate-500 font-bold text-sm">{sub.name}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-8 flex flex-col gap-4">
            <Link to="/register" className="w-full bg-primary text-white py-4 rounded-xl font-bold text-center uppercase tracking-widest text-sm">Enroll Now</Link>
            <button className="w-full border border-slate-200 py-4 rounded-xl font-bold text-slate-600 uppercase tracking-widest text-sm">Portal Login</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
