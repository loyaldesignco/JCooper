import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  Users, 
  CreditCard, 
  Wrench, 
  ShieldCheck, 
  GraduationCap, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Clock,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  FileText,
  LayoutDashboard,
  MapPin
} from 'lucide-react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { UniversityPage } from './components/UniversityPage';
import { ProposalPage } from './components/ProposalPage';
import { ArticleDetailPage } from './components/ArticleDetailPage';
import { ContactPage } from './components/ContactPage';
import { COIChecker } from './components/COIChecker';
import { cn } from './lib/utils';

const ScrollToHash = () => {
  const { hash, pathname } = useLocation();

  React.useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [hash, pathname]);

  return null;
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);
  const location = useLocation();
  const isSubPage = location.pathname === '/university' || location.pathname === '/inquire' || location.pathname === '/contact';

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/#home' },
    { 
      name: 'About', 
      href: '/#about',
      dropdown: [
        { name: 'About', href: '/#about' },
        { name: 'Our Team', href: '/#team' },
        { name: 'Contact Us', href: '/contact' },
        { name: 'Request Proposal', href: '/inquire' }
      ]
    },
    { 
      name: 'Residents', 
      href: '/#tenants',
      dropdown: [
        { name: 'Resident Portal', href: '/#tenants' },
        { name: 'COI & Compliance Checker', href: '/coi-checker' }
      ]
    },
    { 
      name: 'Services', 
      href: '/#services',
      dropdown: [
        { name: 'Property Management', href: '/#services' },
        { name: 'Capital Project Management', href: '/#capital' },
        { name: 'Advisory & Consulting', href: '/#advisory' }
      ]
    },
    { name: 'University', href: '/university' }
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
      (isScrolled || isSubPage) ? "bg-white/95 backdrop-blur-sm shadow-md py-4" : "bg-transparent py-8"
    )}>
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-4">
          <div className="flex flex-col leading-tight">
            <span className={cn(
              "font-serif text-3xl tracking-widest uppercase transition-colors duration-500",
              (isScrolled || isSubPage) ? "text-luxury-navy" : "text-white"
            )}>Jordan Cooper</span>
            <span className={cn(
              "text-xs font-sans font-light tracking-[0.4em] uppercase transition-colors duration-500",
              (isScrolled || isSubPage) ? "text-luxury-gold" : "text-luxury-gold"
            )}>Property Management</span>
          </div>
        </Link>
        
        <div className="hidden lg:flex items-center gap-10 text-xs font-sans font-medium uppercase tracking-[0.2em]">
          {navLinks.map((link) => (
            <div 
              key={link.name} 
              className="relative group"
              onMouseEnter={() => setActiveDropdown(link.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link 
                to={link.href} 
                className={cn(
                  "flex items-center gap-1 transition-all duration-300 hover:text-luxury-gold relative",
                  (isScrolled || isSubPage) ? "text-luxury-navy" : "text-white"
                )}
              >
                {link.name}
                {link.dropdown && <ChevronDown size={12} className={cn("transition-transform duration-300", activeDropdown === link.name && "rotate-180")} />}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-luxury-gold transition-all duration-300 group-hover:w-full" />
              </Link>

              <AnimatePresence>
                {link.dropdown && activeDropdown === link.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 pt-4 w-64"
                  >
                    <div className="bg-white shadow-2xl border border-luxury-stone/20 overflow-hidden">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.name}
                          to={item.href}
                          className="block px-6 py-4 text-luxury-navy hover:bg-luxury-stone/30 hover:text-luxury-gold transition-all duration-300 border-b border-luxury-stone/10 last:border-0"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          <Link 
            to="/inquire" 
            className={cn(
              "px-8 py-3 border transition-all duration-500 font-semibold",
              (isScrolled || isSubPage)
                ? "border-luxury-navy text-luxury-navy hover:bg-luxury-navy hover:text-white" 
                : "border-white text-white hover:bg-white hover:text-luxury-navy"
            )}
          >
            Inquire
          </Link>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden bg-luxury-navy">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury NYC Architecture" 
          className="w-full h-full object-cover opacity-60 scale-105 animate-slow-zoom"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-navy/40 via-transparent to-luxury-navy/80" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="text-luxury-gold font-sans text-xs font-bold uppercase tracking-[0.5em] mb-8 block">
            Established Excellence
          </span>
          <h1 className="text-6xl md:text-8xl font-serif text-white leading-[1.1] mb-10 italic">
            Stewardship Defined <br />
            <span className="not-italic font-normal">by Excellence.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 font-sans font-light leading-relaxed mb-12 max-w-xl tracking-wide">
            Jordan Cooper LLC provides bespoke management services for New York's most prestigious residential addresses.
          </p>
          <div className="flex flex-wrap gap-8">
            <Link to="/inquire" className="group flex items-center gap-4 text-white font-sans text-xs font-bold uppercase tracking-[0.3em] transition-all">
              <span className="w-12 h-[1px] bg-luxury-gold group-hover:w-20 transition-all duration-500" />
              Partner With Us
            </Link>
            <a href="#tenants" className="group flex items-center gap-4 text-white/60 font-sans text-xs font-bold uppercase tracking-[0.3em] transition-all hover:text-white">
              <span className="w-12 h-[1px] bg-white/20 group-hover:bg-white transition-all duration-500" />
              Resident Access
            </a>
          </div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-12 left-8 z-10 hidden md:block">
        <div className="flex items-center gap-4 text-white/40 text-xs font-sans uppercase tracking-[0.3em]">
          <span>Manhattan</span>
          <span className="w-1 h-1 bg-luxury-gold rounded-full" />
          <span>Brooklyn</span>
          <span className="w-1 h-1 bg-luxury-gold rounded-full" />
          <span>Queens</span>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 bg-luxury-stone">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=1992&auto=format&fit=crop" 
                alt="Luxury Building" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-12 -right-12 w-64 h-80 bg-luxury-navy p-10 hidden md:flex flex-col justify-end">
              <span className="text-luxury-gold text-5xl font-serif mb-4">35+</span>
              <p className="text-white/60 text-xs font-sans uppercase tracking-widest leading-loose">
                Years of Unparalleled Service in NYC
              </p>
            </div>
          </div>
          
          <div>
            <span className="text-luxury-gold font-sans text-xs font-bold uppercase tracking-[0.4em] mb-6 block">
              Our Philosophy
            </span>
            <h2 className="text-5xl font-serif text-luxury-navy mb-10 leading-tight">
              Management as an <br />Art Form.
            </h2>
            <p className="text-luxury-charcoal/70 text-lg font-sans font-light leading-relaxed mb-8">
              At Jordan Cooper LLC, we believe that property management is more than just maintenance—it's about stewardship. We treat every building as a unique asset with its own history and future.
            </p>
            <p className="text-luxury-charcoal/70 text-lg font-sans font-light leading-relaxed mb-12">
              Our team of seasoned professionals brings a level of sophistication and attention to detail that is rare in the industry. From financial transparency to white-glove resident services, we set the standard.
            </p>
            <div className="grid grid-cols-2 gap-10">
              <div>
                <h4 className="text-luxury-navy font-serif text-xl mb-2">Bespoke Service</h4>
                <p className="text-luxury-charcoal/50 text-xs font-sans uppercase tracking-wider">Tailored to your board's needs</p>
              </div>
              <div>
                <h4 className="text-luxury-navy font-serif text-xl mb-2">Expert Compliance</h4>
                <p className="text-luxury-charcoal/50 text-xs font-sans uppercase tracking-wider">Navigating NYC regulations</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const LogoImage = ({ logo, title, icon }: { logo: string | null, title: string, icon?: React.ReactNode }) => {
  const [error, setError] = React.useState(false);

  if (error || !logo) {
    return (
      <div className="text-luxury-gold">
        {icon || <Building2 size={24} />}
      </div>
    );
  }

  return (
    <img 
      src={logo} 
      alt={title} 
      className="max-w-full max-h-full object-contain"
      onError={() => setError(true)}
      referrerPolicy="no-referrer"
    />
  );
};

const TenantPortal = () => {
  const links = [
    { 
      title: "Payments (ClickPay)", 
      url: "https://www.clickpay.com/", 
      label: "Financial",
      logo: "https://www.google.com/s2/favicons?domain=clickpay.com&sz=128",
      description: "Secure online portal for rent and common charge payments."
    },
    { 
      title: "Payments (Bilt)", 
      url: "https://www.biltrewards.com/", 
      label: "Financial",
      logo: "https://www.google.com/s2/favicons?domain=biltrewards.com&sz=128",
      description: "Pay rent or common charges and earn rewards with Bilt."
    },
    { 
      title: "BuildingLink", 
      url: "https://secure.buildinglink.com", 
      label: "Operations",
      logo: "https://www.google.com/s2/favicons?domain=buildinglink.com&sz=128",
      description: "Package tracking, maintenance requests, and building news."
    },
    { 
      title: "Lease Renewal", 
      url: "https://secure.buildinglink.com", 
      label: "Administrative",
      logo: null,
      icon: <FileText size={24} />,
      description: "Streamlined digital lease renewal process."
    },
    { 
      title: "Domicile", 
      url: "https://www.domicile.com/", 
      label: "Applications",
      logo: "https://www.google.com/s2/favicons?domain=domicile.com&sz=128",
      description: "Manage your apartment apartment application and documentation."
    },
  ];

  return (
    <section id="tenants" className="py-32 bg-luxury-stone/20">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-20">
          <span className="text-luxury-gold font-sans text-xs font-bold uppercase tracking-[0.4em] mb-6 block">
            Resident Services
          </span>
          <h2 className="text-5xl font-serif text-luxury-navy mb-6 italic">The Digital Concierge.</h2>
          <div className="w-20 h-[1px] bg-luxury-gold mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {links.map((link, i) => (
            <a 
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-white p-10 border border-luxury-stone/30 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-start justify-between mb-8">
                  <div className="w-12 h-12 bg-luxury-stone/10 p-2 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-500">
                    <LogoImage logo={link.logo} title={link.title} icon={link.icon} />
                  </div>
                  <ArrowRight size={20} className="text-luxury-gold transform -rotate-45 group-hover:rotate-0 transition-all duration-500" />
                </div>
                
                <span className="text-luxury-gold text-xs font-sans font-bold uppercase tracking-[0.3em] mb-3 block">
                  {link.label}
                </span>
                
                <h3 className="text-2xl font-serif text-luxury-navy mb-4 group-hover:text-luxury-gold transition-colors">
                  {link.title}
                </h3>
                
                <p className="text-luxury-charcoal/50 text-xs font-sans font-light leading-relaxed mt-auto">
                  {link.description}
                </p>
              </div>
              
              <div className="absolute bottom-0 left-0 w-full h-1 bg-luxury-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </a>
          ))}
        </div>
        
        <div className="mt-20 flex flex-col md:flex-row justify-between items-center p-10 border border-luxury-stone bg-luxury-stone/30">
          <div className="flex items-center gap-6 mb-8 md:mb-0">
            <Clock className="text-luxury-gold" size={24} />
            <div>
              <p className="text-sm font-sans font-bold uppercase tracking-widest text-luxury-navy">Office Hours</p>
              <p className="text-base font-sans text-luxury-charcoal/60">Mon — Fri: 9:00 AM – 5:00 PM EST</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <Phone className="text-luxury-gold" size={24} />
            <div>
              <p className="text-sm font-sans font-bold uppercase tracking-widest text-luxury-navy">24/7 Support</p>
              <p className="text-base font-sans text-luxury-charcoal/60">Emergency Building Services</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-32 bg-luxury-navy text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
        <div className="w-full h-full border-l border-white/20 transform skew-x-12" />
      </div>
      
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <span className="text-luxury-gold font-sans text-xs font-bold uppercase tracking-[0.4em] mb-6 block">
              Our Expertise
            </span>
            <h2 className="text-5xl font-serif mb-10 leading-tight italic">
              Bespoke <br />
              <span className="not-italic">Management Solutions.</span>
            </h2>
            <p className="text-white/60 text-lg font-sans font-light leading-relaxed mb-12">
              Jordan Cooper LLC provides a sophisticated suite of services designed to manage NYC's most prestigious properties with absolute clarity and precision.
            </p>
            
            <div className="space-y-12">
              <div id="services-list" className="scroll-mt-32">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-2 h-2 bg-luxury-gold rounded-full" />
                  <h3 className="text-xl font-serif uppercase tracking-[0.2em] text-luxury-gold">Property Management</h3>
                </div>
                <p className="text-white/40 text-sm font-sans font-light leading-relaxed pl-6">
                  Comprehensive oversight of residential assets, from financial transparency to white-glove resident services.
                </p>
              </div>

              <div id="capital" className="scroll-mt-32">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-2 h-2 bg-luxury-gold rounded-full" />
                  <h3 className="text-xl font-serif uppercase tracking-[0.2em] text-luxury-gold">Capital Project Management</h3>
                </div>
                <p className="text-white/40 text-sm font-sans font-light leading-relaxed pl-6">
                  Expert guidance on building improvements, infrastructure upgrades, and large-scale renovations.
                </p>
              </div>

              <div id="advisory" className="scroll-mt-32">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-2 h-2 bg-luxury-gold rounded-full" />
                  <h3 className="text-xl font-serif uppercase tracking-[0.2em] text-luxury-gold">Advisory & Consulting</h3>
                </div>
                <p className="text-white/40 text-sm font-sans font-light leading-relaxed pl-6">
                  Strategic planning, financial analysis, and compliance monitoring for boards and property owners.
                </p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-8">
            <div className="p-12 border border-white/10 bg-white/5 backdrop-blur-sm">
              <FileText className="text-luxury-gold mb-6" size={32} />
              <h4 className="text-2xl font-serif mb-4">Financial Clarity</h4>
              <p className="text-white/40 text-sm font-sans font-light leading-relaxed">
                Real-time financial reporting and secure document archives ensure boards have the information needed for informed decisions.
              </p>
            </div>
            <div className="p-12 border border-white/10 bg-white/5 backdrop-blur-sm">
              <ShieldCheck className="text-luxury-gold mb-6" size={32} />
              <h4 className="text-2xl font-serif mb-4">Compliance Excellence</h4>
              <p className="text-white/40 text-sm font-sans font-light leading-relaxed">
                Proactive monitoring of NYC local laws and regulations to ensure your building remains fully compliant and secure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Team = () => {
  const team = [
    { name: "Paul Brensilber", role: "Founder and President", email: "pbrensilber@jordancooper.com", phone: "(212) 613-4602" },
    { name: "Michele Moiger, CPA", role: "Chief Financial Officer", email: "mmoiger@jordancooper.com", phone: "(212) 613-4606" },
    { name: "Kelly Vitale", role: "Controller", email: "kvitale@jordancooper.com", phone: "(212) 613-4616" },
    { name: "Donna Agosta", role: "Director of Management", email: "dagosta@jordancooper.com", phone: "(212) 613-4611" },
    { name: "Philip Borekciyan", role: "Director Of Accounting and Leasing", email: "pborekciyan@jordancooper.com", phone: "(212) 613-4609" },
    { name: "Jared Kalt", role: "Director of Transfer Department, Insurance", email: "jkalt@jordancooper.com", phone: "(212) 613-4617" },
    { name: "Maryann Rama", role: "Director of Accounts Payable", email: "mrama@jordancooper.com", phone: "(212) 613-4607" },
    { name: "Vicenta G. Solatorre", role: "Director of Accounts Receivable", email: "vsolatorre@jordancooper.com", phone: "(212) 613-4612" },
    { name: "Omar Padial", role: "Senior Property Manager", email: "opadial@jordancooper.com", phone: "(212) 613-4619" },
    { name: "Daniel Daskal", role: "Property Manager", email: "ddaskal@jordancooper.com", phone: "(212) 613-4613" },
    { name: "Kelvin Fernandez", role: "Assistant Property Manager", email: "kfernandez@jordancooper.com", phone: "(212) 613-4621" }
  ];

  return (
    <section id="team" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-24">
          <span className="text-luxury-gold font-sans text-xs font-bold uppercase tracking-[0.4em] mb-6 block">
            Our Leadership
          </span>
          <h2 className="text-5xl font-serif text-luxury-navy mb-6">The Team Behind the Excellence.</h2>
          <div className="w-20 h-[1px] bg-luxury-gold mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
          {team.map((member, i) => (
            <div key={i} className="group border-l border-luxury-stone pl-8 py-2 hover:border-luxury-gold transition-colors duration-500">
              <h4 className="text-xl font-serif text-luxury-navy mb-1 group-hover:text-luxury-gold transition-colors">{member.name}</h4>
              <p className="text-luxury-gold text-xs font-sans font-bold uppercase tracking-widest mb-4 leading-tight">{member.role}</p>
              <div className="space-y-2">
                {member.phone && (
                  <p className="text-sm font-sans text-luxury-charcoal/60 flex items-center gap-2">
                    <Phone size={10} className="text-luxury-gold" /> {member.phone}
                  </p>
                )}
                <p className="text-sm font-sans text-luxury-charcoal/60 flex items-center gap-2">
                  <Mail size={10} className="text-luxury-gold" /> {member.email}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const University = () => {
  return (
    <section id="university-preview" className="py-32 bg-luxury-stone">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <div className="flex-1 order-2 lg:order-1">
            <span className="text-luxury-gold font-sans text-xs font-bold uppercase tracking-[0.4em] mb-6 block">
              The Future of Management
            </span>
            <h2 className="text-5xl font-serif text-luxury-navy mb-8">Jordan Cooper University.</h2>
            <p className="text-luxury-charcoal/70 text-lg font-sans font-light leading-relaxed mb-10">
              Launching in late 2024, JC University is our proprietary educational platform designed to elevate the knowledge of our staff, board members, and residents.
            </p>
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="mt-1"><ChevronRight size={16} className="text-luxury-gold" /></div>
                <p className="text-sm font-sans text-luxury-charcoal/60 italic">"Your Ten-Year Capital Plan Is Already Obsolete"</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1"><ChevronRight size={16} className="text-luxury-gold" /></div>
                <p className="text-sm font-sans text-luxury-charcoal/60 italic">"Local Law 97: The 2026 Midpoint Check"</p>
              </div>
            </div>
            <Link to="/university" className="px-10 py-4 border border-luxury-navy text-luxury-navy font-sans font-bold text-xs uppercase tracking-[0.3em] hover:bg-luxury-navy hover:text-white transition-all">
              Visit JC University
            </Link>
          </div>
          <div className="flex-1 order-1 lg:order-2">
            <div className="relative">
              <div className="aspect-square overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
                <img 
                  src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2070&auto=format&fit=crop" 
                  alt="Education" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 border-[20px] border-white/20 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-24">
          <div>
            <span className="text-luxury-gold font-sans text-xs font-bold uppercase tracking-[0.4em] mb-6 block">
              Inquiries
            </span>
            <h2 className="text-5xl font-serif text-luxury-navy mb-10 italic">
              Begin a <br />
              <span className="not-italic">New Partnership.</span>
            </h2>
            <p className="text-luxury-charcoal/60 text-lg font-sans font-light leading-relaxed mb-12 max-w-md">
              We invite you to experience a higher standard of property management. Contact our executive team to discuss your building's future.
            </p>
            
            <Link 
              to="/inquire" 
              className="inline-block px-10 py-4 bg-luxury-navy text-white font-sans font-bold text-xs uppercase tracking-[0.3em] hover:bg-luxury-gold transition-all mb-16"
            >
              Request a Proposal
            </Link>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <p className="text-xs font-sans font-bold uppercase tracking-[0.3em] text-luxury-gold mb-4">Executive Office</p>
                <p className="text-base font-sans text-luxury-navy font-medium mb-1">New York, NY</p>
                <p className="text-sm font-sans text-luxury-charcoal/60">212-888-6100</p>
              </div>
              <div>
                <p className="text-xs font-sans font-bold uppercase tracking-[0.3em] text-luxury-gold mb-4">Digital</p>
                <p className="text-base font-sans text-luxury-navy font-medium mb-1">info@jordancooper.com</p>
                <p className="text-sm font-sans text-luxury-charcoal/60">@jordancooperllc</p>
              </div>
            </div>
          </div>

          <div className="bg-luxury-stone p-16">
            <form className="space-y-10">
              <div className="space-y-1">
                <label className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-luxury-navy/20 py-3 focus:border-luxury-gold outline-none transition-all font-sans text-sm" placeholder="Johnathan Sterling" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">Email Address</label>
                <input type="email" className="w-full bg-transparent border-b border-luxury-navy/20 py-3 focus:border-luxury-gold outline-none transition-all font-sans text-sm" placeholder="j.sterling@residence.com" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">Property Address</label>
                <input type="text" className="w-full bg-transparent border-b border-luxury-navy/20 py-3 focus:border-luxury-gold outline-none transition-all font-sans text-sm" placeholder="740 Park Avenue, NYC" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">Message</label>
                <textarea rows={3} className="w-full bg-transparent border-b border-luxury-navy/20 py-3 focus:border-luxury-gold outline-none transition-all font-sans text-sm resize-none" placeholder="Your inquiry..."></textarea>
              </div>
              <button className="w-full bg-luxury-navy text-white py-5 font-sans font-bold text-xs uppercase tracking-[0.4em] hover:bg-luxury-gold transition-all">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-luxury-navy text-white py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-24">
          <div className="max-w-sm">
            <div className="flex flex-col leading-tight mb-8">
              <span className="font-serif text-3xl tracking-widest uppercase">Jordan Cooper</span>
              <span className="text-xs font-sans font-light tracking-[0.4em] uppercase text-luxury-gold">Property Management</span>
            </div>
            <p className="text-white/40 text-base font-sans font-light leading-relaxed mb-6">
              New York, NY<br />
              T: 212-888-6100
            </p>
            <p className="text-white/40 text-sm font-sans font-light leading-relaxed">
              Providing unparalleled stewardship for New York City's most distinguished residential properties.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
            <div>
              <h4 className="text-xs font-sans font-bold uppercase tracking-[0.3em] text-luxury-gold mb-8">Navigation</h4>
              <ul className="space-y-4 text-sm font-sans font-light text-white/60">
                <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><a href="#tenants" className="hover:text-white transition-colors">Residents</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-sans font-bold uppercase tracking-[0.3em] text-luxury-gold mb-8">Social</h4>
              <ul className="space-y-4 text-sm font-sans font-light text-white/60">
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition-colors">TikTok</a></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h4 className="text-xs font-sans font-bold uppercase tracking-[0.3em] text-luxury-gold mb-8">Legal</h4>
              <ul className="space-y-4 text-sm font-sans font-light text-white/60">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Use</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-xs font-sans font-light text-white/20 tracking-widest uppercase">
            © 2024 Jordan Cooper LLC. All rights reserved.
          </p>
          <div className="flex gap-12">
            <Instagram size={16} className="text-white/20 hover:text-luxury-gold cursor-pointer transition-colors" />
            <Facebook size={16} className="text-white/20 hover:text-luxury-gold cursor-pointer transition-colors" />
            <Mail size={16} className="text-white/20 hover:text-luxury-gold cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white selection:bg-luxury-gold/30 selection:text-luxury-navy">
        <ScrollToHash />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <About />
                <Team />
                <TenantPortal />
                <ServicesSection />
                <University />
                <Contact />
              </>
            } />
            <Route path="/university" element={<UniversityPage />} />
            <Route path="/university/:id" element={<ArticleDetailPage />} />
            <Route path="/coi-checker" element={<COIChecker />} />
            <Route path="/inquire" element={<ProposalPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
