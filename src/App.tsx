import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Globe, Menu, X, MessageCircle, ChevronDown, CheckCircle2, Calculator, ExternalLink, Star, ArrowRight, MapPin, Search, Download, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { cn, Language } from './types';
import { PROJECTS, CITIES, BLOG_POSTS, TESTIMONIALS, TRANSLATIONS } from './constants';

// --- Components ---

const Navbar = ({ lang, setLang }: { lang: Language; setLang: (l: Language) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = () => setLang(lang === 'fr' ? 'ar' : 'fr');

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
    )}>
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">I</div>
          <span className={cn(
            "font-display font-bold text-xl tracking-tight transition-colors",
            isScrolled ? "text-primary" : "text-white"
          )}>
            IMMO ALGÉRIE
          </span>
        </div>

        {/* Desktop Nav */}
        <div className={cn(
          "hidden lg:flex items-center gap-8 font-medium",
          isScrolled ? "text-gray-700" : "text-white"
        )}>
          <a href="#projets" className="hover:text-secondary transition-colors">{t.projects}</a>
          <a href="#localites" className="hover:text-secondary transition-colors">{t.localities}</a>
          <a href="#investir" className="hover:text-secondary transition-colors">{t.investir}</a>
          <a href="#blog" className="hover:text-secondary transition-colors">{t.blog}</a>
          <a href="#contact" className="hover:text-secondary transition-colors">{t.contact}</a>
        </div>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-6">
          <button 
            onClick={toggleLang}
            className={cn(
              "flex items-center gap-2 font-bold hover:text-secondary transition-colors",
              isScrolled ? "text-primary" : "text-white"
            )}
          >
            <Globe size={18} />
            {lang === 'fr' ? 'العربية' : 'FR'}
          </button>
          
          <div className={cn(
            "flex items-center gap-2 font-mono font-semibold",
            isScrolled ? "text-primary" : "text-white"
          )}>
            <Phone size={18} className="text-secondary" />
            +213 05 50 00 00 00
          </div>

          <a 
            href="#contact"
            className="bg-secondary hover:bg-secondary/90 text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg hover:shadow-secondary/20"
          >
            {t.contactUs}
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={cn("lg:hidden", isScrolled ? "text-primary" : "text-white")}
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: lang === 'fr' ? '100%' : '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: lang === 'fr' ? '100%' : '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[60] p-6 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white font-bold">I</div>
                <span className="font-display font-bold text-primary">IMMO ALGÉRIE</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-primary">
                <X size={32} />
              </button>
            </div>

            <div className="flex flex-col gap-6 text-2xl font-semibold text-primary">
              <a href="#projets" onClick={() => setIsMobileMenuOpen(false)}>{t.projects}</a>
              <a href="#localites" onClick={() => setIsMobileMenuOpen(false)}>{t.localities}</a>
              <a href="#investir" onClick={() => setIsMobileMenuOpen(false)}>{t.investir}</a>
              <a href="#blog" onClick={() => setIsMobileMenuOpen(false)}>{t.blog}</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>{t.contact}</a>
            </div>

            <div className="mt-auto pt-8 border-t border-gray-100 space-y-6">
              <button 
                onClick={() => { toggleLang(); setIsMobileMenuOpen(false); }}
                className="flex items-center gap-3 text-xl font-bold text-primary"
              >
                <Globe /> {lang === 'fr' ? 'العربية' : 'Français'}
              </button>
              <div className="flex items-center gap-3 text-xl font-mono font-semibold text-primary">
                <Phone className="text-secondary" /> +213 05 50 00 00 00
              </div>
              <a 
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full bg-primary text-white text-center py-4 rounded-xl text-xl font-bold"
              >
                {t.contactUs}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ lang }: { lang: Language }) => {
  const t = TRANSLATIONS[lang].hero;
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/algiers-skyline/1920/1080" 
          alt="Algiers Skyline" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/60 to-primary/90" />
      </div>

      <div className="container-custom relative z-10 pt-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="inline-block bg-secondary/20 text-secondary px-4 py-1 rounded-full text-sm font-bold tracking-widest mb-6 border border-secondary/30">
            {t.label}
          </span>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-[1.1]">
            {t.title}
          </h1>
          <p className="text-xl text-white/80 mb-10 leading-relaxed max-w-2xl">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <button className="bg-secondary hover:bg-secondary/90 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-xl shadow-secondary/20 flex items-center justify-center gap-2 group">
              {t.ctaPrimary}
              <ArrowRight size={20} className={cn("transition-transform", lang === 'ar' ? "group-hover:-translate-x-1 rotate-180" : "group-hover:translate-x-1")} />
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-full font-bold text-lg transition-all">
              {t.ctaSecondary}
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-white/10">
            {[
              { icon: <CheckCircle2 className="text-secondary" />, text: t.badge1 },
              { icon: <CheckCircle2 className="text-secondary" />, text: t.badge2 },
              { icon: <CheckCircle2 className="text-secondary" />, text: t.badge3 },
              { icon: <CheckCircle2 className="text-secondary" />, text: t.badge4 },
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-3 text-white/90 text-sm font-medium">
                {badge.icon}
                <span>{badge.text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SearchWidget = ({ lang }: { lang: Language }) => {
  const t = TRANSLATIONS[lang].search;
  return (
    <div className="container-custom -mt-16 relative z-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 border border-gray-100"
      >
        <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
          <Search size={20} className="text-secondary" />
          {t.title}
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">{t.wilaya}</label>
            <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 outline-none transition-all">
              <option>{t.all}</option>
              <option>Alger</option>
              <option>Oran</option>
              <option>Constantine</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">{t.commune}</label>
            <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 outline-none transition-all">
              <option>{t.all}</option>
              <option>Chéraga</option>
              <option>Hydra</option>
              <option>Birkhadem</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">{t.type}</label>
            <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 outline-none transition-all">
              <option>{t.all}</option>
              <option>F2</option>
              <option>F3</option>
              <option>F4</option>
              <option>F5</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">{t.budget}</label>
            <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 outline-none transition-all">
              <option>{t.all}</option>
              <option>&lt; 5M DA</option>
              <option>5M - 10M DA</option>
              <option>10M - 20M DA</option>
              <option>+20M DA</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full bg-primary hover:bg-primary/95 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2">
              <Search size={18} />
              {t.search}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const IntentCards = ({ lang }: { lang: Language }) => {
  const t = TRANSLATIONS[lang].intent;
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Habiter */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col items-start group"
          >
            <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="text-3xl font-display font-bold text-primary mb-4">{t.habiter.title}</h3>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">{t.habiter.desc}</p>
            <button className="mt-auto text-primary font-bold flex items-center gap-2 group-hover:text-secondary transition-colors">
              {t.habiter.cta} <ArrowRight size={20} className={cn("transition-transform", lang === 'ar' ? "rotate-180 group-hover:-translate-x-2" : "group-hover:translate-x-2")} />
            </button>
          </motion.div>

          {/* Investir */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-primary p-10 rounded-[2.5rem] shadow-xl flex flex-col items-start group"
          >
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-white mb-8 group-hover:bg-secondary transition-colors">
              <Star size={32} />
            </div>
            <h3 className="text-3xl font-display font-bold text-white mb-4">{t.investir.title}</h3>
            <p className="text-white/70 mb-8 text-lg leading-relaxed">{t.investir.desc}</p>
            <button className="mt-auto text-white font-bold flex items-center gap-2 group-hover:text-secondary transition-colors">
              {t.investir.cta} <ArrowRight size={20} className={cn("transition-transform", lang === 'ar' ? "rotate-180 group-hover:-translate-x-2" : "group-hover:translate-x-2")} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ProjectGrid = ({ lang }: { lang: Language }) => {
  const t = TRANSLATIONS[lang].projects;
  
  return (
    <section id="projets" className="section-padding bg-accent/30">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">{t.title}</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.name[lang]} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider",
                    project.status === 'livre' ? "bg-green-500" : project.status === 'en_cours' ? "bg-orange-500" : "bg-blue-500"
                  )}>
                    {t.status[project.status]}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-primary uppercase tracking-wider">
                    {project.city[lang]}
                  </span>
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold text-primary mb-2">{project.name[lang]}</h3>
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-6">
                  <MapPin size={16} className="text-secondary" />
                  {project.location[lang]}
                </div>
                
                <div className="flex items-center gap-2 mb-8">
                  {project.types.map(type => (
                    <span key={type} className="bg-accent text-primary px-3 py-1 rounded-lg text-xs font-bold">
                      {type}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                  <div>
                    <span className="block text-xs text-gray-400 uppercase font-bold mb-1">{t.from}</span>
                    <span className="text-xl font-mono font-bold text-primary">
                      {project.price.toLocaleString()} DA
                    </span>
                  </div>
                  <button className="w-12 h-12 rounded-full border border-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all group-hover:border-primary">
                    <ArrowRight size={20} className={cn(lang === 'ar' && "rotate-180")} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="bg-primary text-white px-10 py-4 rounded-full font-bold shadow-xl shadow-primary/20 hover:bg-primary/95 transition-all">
            {t.viewAll}
          </button>
        </div>
      </div>
    </section>
  );
};

const Localities = ({ lang }: { lang: Language }) => {
  const t = TRANSLATIONS[lang].localities;
  return (
    <section id="localites" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">{t.title}</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CITIES.map((city) => (
            <motion.div 
              key={city.id}
              whileHover={{ y: -5 }}
              className="relative h-80 rounded-3xl overflow-hidden group cursor-pointer"
            >
              <img 
                src={city.image} 
                alt={city.name[lang]} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h4 className="text-2xl font-bold mb-1">{city.name[lang]}</h4>
                <p className="text-sm text-white/70 font-medium">{city.projectsCount} {t.projects}</p>
                <div className="mt-4 flex items-center gap-2 text-secondary font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  {t.view} <ArrowRight size={16} className={cn(lang === 'ar' && "rotate-180")} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Financing = ({ lang }: { lang: Language }) => {
  const t = TRANSLATIONS[lang].financing;
  const [price, setPrice] = useState(10000000);
  const [deposit, setDeposit] = useState(2000000);
  const [years, setYears] = useState(20);
  const [monthly, setMonthly] = useState(0);

  useEffect(() => {
    const loanAmount = price - deposit;
    const annualRate = 0.0575;
    const monthlyRate = annualRate / 12;
    const months = years * 12;
    
    if (loanAmount > 0) {
      const payment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
      setMonthly(Math.round(payment));
    } else {
      setMonthly(0);
    }
  }, [price, deposit, years]);

  return (
    <section className="section-padding bg-primary text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-1/4 pointer-events-none" />
      
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">{t.title}</h2>
            <p className="text-white/70 text-lg mb-12 leading-relaxed">{t.subtitle}</p>
            
            <div className="grid grid-cols-2 gap-8 mb-12">
              <div className="bg-white/10 p-6 rounded-2xl border border-white/10">
                <span className="block text-xs font-bold text-secondary uppercase tracking-widest mb-2">{t.rate}</span>
                <span className="text-3xl font-mono font-bold">5.75%</span>
              </div>
              <div className="bg-white/10 p-6 rounded-2xl border border-white/10">
                <span className="block text-xs font-bold text-secondary uppercase tracking-widest mb-2">{t.duration}</span>
                <span className="text-3xl font-mono font-bold">25 ans</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-8 opacity-50 grayscale brightness-200">
              {['CNEP', 'CPA', 'BNA', 'BDL'].map(bank => (
                <div key={bank} className="text-2xl font-bold font-mono">{bank}</div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 text-primary shadow-2xl">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Calculator className="text-secondary" />
              {t.simulate}
            </h3>
            
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between text-sm font-bold">
                  <label>Prix du bien (DA)</label>
                  <span className="font-mono text-secondary">{price.toLocaleString()} DA</span>
                </div>
                <input 
                  type="range" min="3000000" max="50000000" step="100000"
                  value={price} onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-secondary"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-sm font-bold">
                  <label>Apport personnel (DA)</label>
                  <span className="font-mono text-secondary">{deposit.toLocaleString()} DA</span>
                </div>
                <input 
                  type="range" min="0" max={price * 0.5} step="100000"
                  value={deposit} onChange={(e) => setDeposit(Number(e.target.value))}
                  className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-secondary"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-sm font-bold">
                  <label>Durée (années)</label>
                  <span className="font-mono text-secondary">{years} ans</span>
                </div>
                <input 
                  type="range" min="5" max="30" step="1"
                  value={years} onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-secondary"
                />
              </div>

              <div className="pt-8 border-t border-gray-100">
                <span className="block text-center text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Mensualité estimée</span>
                <span className="block text-center text-4xl md:text-5xl font-mono font-bold text-primary">
                  {monthly.toLocaleString()} <span className="text-xl">DA/mois</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Diaspora = ({ lang }: { lang: Language }) => {
  const t = TRANSLATIONS[lang].diaspora;
  return (
    <section id="investir" className="section-padding bg-accent/30 overflow-hidden">
      <div className="container-custom">
        <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden flex flex-col lg:flex-row border border-gray-100">
          <div className="lg:w-1/2 p-10 md:p-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">{t.title}</h2>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">{t.subtitle}</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {[
                { icon: <Phone size={20} />, text: lang === 'fr' ? 'Conseiller dédié diaspora' : 'مستشار خاص بالجالية' },
                { icon: <CheckCircle2 size={20} />, text: lang === 'fr' ? 'Procuration notariale acceptée' : 'قبول الوكالة الموثقة' },
                { icon: <Globe size={20} />, text: lang === 'fr' ? 'Paiement par virement SWIFT' : 'الدفع عبر تحويل SWIFT' },
                { icon: <ExternalLink size={20} />, text: lang === 'fr' ? 'Visite virtuelle 360°' : 'زيارة افتراضية 360°' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-primary font-semibold">
                  <div className="text-secondary">{item.icon}</div>
                  {item.text}
                </div>
              ))}
            </div>

            <button className="bg-primary text-white px-10 py-4 rounded-full font-bold shadow-xl shadow-primary/20 hover:bg-primary/95 transition-all">
              {t.cta}
            </button>

            <div className="mt-12 flex gap-4 grayscale opacity-50">
              {['🇩🇿', '🇫🇷', '🇨🇦', '🇦🇪', '🇬🇧', '🇧🇪'].map(flag => (
                <span key={flag} className="text-2xl">{flag}</span>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2 relative min-h-[400px]">
            <img 
              src="https://picsum.photos/seed/diaspora/1000/1000" 
              alt="Algerian Diaspora" 
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/20" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Blog = ({ lang }: { lang: Language }) => {
  const t = TRANSLATIONS[lang].projects; // Using some common keys
  return (
    <section id="blog" className="section-padding">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">
              {lang === 'fr' ? 'Actualités Immobilières' : 'أخبار العقارات'}
            </h2>
            <p className="text-gray-600 text-lg">
              {lang === 'fr' ? 'Suivez les dernières tendances du marché en Algérie' : 'تابع آخر اتجاهات السوق في الجزائر'}
            </p>
          </div>
          <button className="text-primary font-bold flex items-center gap-2 hover:text-secondary transition-colors">
            {lang === 'fr' ? 'Voir tout le blog' : 'شاهد كل المدونة'} <ArrowRight size={20} className={cn(lang === 'ar' && "rotate-180")} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map(post => (
            <motion.div 
              key={post.id}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 group"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title[lang]} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-secondary text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    {post.category[lang]}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <span className="block text-xs text-gray-400 font-bold mb-3">{post.date}</span>
                <h3 className="text-xl font-bold text-primary mb-6 leading-snug group-hover:text-secondary transition-colors">
                  {post.title[lang]}
                </h3>
                <button className="text-primary font-bold text-sm flex items-center gap-2">
                  {lang === 'fr' ? 'Lire l\'article' : 'اقرأ المقال'} <ArrowRight size={16} className={cn(lang === 'ar' && "rotate-180")} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = ({ lang }: { lang: Language }) => {
  return (
    <section className="section-padding bg-accent/30">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">
            {lang === 'fr' ? 'Ils nous font confiance' : 'هم يثقون بنا'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map(item => (
            <div key={item.id} className="bg-white p-10 rounded-[2.5rem] shadow-lg border border-gray-100 relative">
              <div className="flex gap-1 mb-6">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-gray-600 text-lg italic mb-8 leading-relaxed">"{item.quote[lang]}"</p>
              <div>
                <h4 className="font-bold text-primary text-lg">{item.name}</h4>
                <p className="text-sm text-gray-400 font-medium">{item.location[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = ({ lang }: { lang: Language }) => {
  const t = TRANSLATIONS[lang].contact;
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: any) => {
    console.log(data);
    alert(lang === 'fr' ? 'Message envoyé avec succès !' : 'تم إرسال الرسالة بنجاح!');
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">{t.title}</h2>
            <p className="text-gray-600 text-lg mb-12">
              {lang === 'fr' ? 'Nous vous rappelons sous 24h' : 'جوابنا في أقل من 24 ساعة'}
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center text-primary shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">{lang === 'fr' ? 'Adresse' : 'العنوان'}</h4>
                  <p className="text-gray-500">{t.details.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center text-primary shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">{lang === 'fr' ? 'Téléphone' : 'الهاتف'}</h4>
                  <p className="text-gray-500 font-mono">+213 (0)5 50 00 00 00</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center text-primary shrink-0">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">WhatsApp</h4>
                  <p className="text-gray-500 font-mono">+213 (0)5 50 00 00 01</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-8 bg-primary rounded-3xl text-white">
              <h4 className="font-bold text-xl mb-4">{lang === 'fr' ? 'Horaires d\'ouverture' : 'أوقات العمل'}</h4>
              <p className="text-white/70">{t.details.hours}</p>
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-gray-100">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">{t.form.name}</label>
                  <input {...register('name')} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">{t.form.firstName}</label>
                  <input {...register('firstName')} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">{t.form.phone}</label>
                <div className="flex">
                  <span className="bg-gray-100 border border-r-0 border-gray-200 rounded-l-xl px-4 py-3 text-gray-500 font-mono flex items-center">+213</span>
                  <input {...register('phone')} className="w-full bg-gray-50 border border-gray-200 rounded-r-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">{t.form.email}</label>
                <input {...register('email')} type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">{t.form.message}</label>
                <textarea {...register('message')} rows={4} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none" />
              </div>
              <button type="submit" className="w-full bg-secondary text-white py-4 rounded-xl font-bold shadow-xl shadow-secondary/20 hover:bg-secondary/90 transition-all">
                {t.form.submit}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ lang }: { lang: Language }) => {
  const t = TRANSLATIONS[lang].footer;
  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="container-custom">
        {/* Newsletter */}
        <div className="bg-white/5 rounded-[2.5rem] p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 mb-20 border border-white/10">
          <div className="max-w-md text-center lg:text-left">
            <h3 className="text-2xl font-bold mb-2">{t.newsletter}</h3>
            <p className="text-white/60">{lang === 'fr' ? 'Ne manquez aucune opportunité d\'investissement.' : 'لا تفوت أي فرصة استثمارية.'}</p>
          </div>
          <div className="flex w-full lg:w-auto max-w-lg gap-2">
            <input 
              type="email" 
              placeholder={lang === 'fr' ? 'Votre email' : 'بريدك الإلكتروني'}
              className="flex-1 bg-white/10 border border-white/20 rounded-xl px-6 py-4 outline-none focus:ring-2 focus:ring-secondary/50 transition-all"
            />
            <button className="bg-secondary text-white px-8 py-4 rounded-xl font-bold whitespace-nowrap">
              {t.subscribe}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-20">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center text-white font-bold text-xl">I</div>
              <span className="font-display font-bold text-xl tracking-tight">IMMO ALGÉRIE</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-8">
              {lang === 'fr' 
                ? 'Le leader de la promotion immobilière en Algérie. Des projets d\'exception pour une vie meilleure.' 
                : 'الرائد في الترقية العقارية في الجزائر. مشاريع استثنائية لحياة أفضل.'}
            </p>
            <div className="flex gap-4">
              <Facebook size={20} className="text-white/50 hover:text-secondary cursor-pointer transition-colors" />
              <Instagram size={20} className="text-white/50 hover:text-secondary cursor-pointer transition-colors" />
              <Linkedin size={20} className="text-white/50 hover:text-secondary cursor-pointer transition-colors" />
              <Youtube size={20} className="text-white/50 hover:text-secondary cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-8 text-secondary uppercase tracking-widest text-xs">{TRANSLATIONS[lang].nav.projects}</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">{lang === 'fr' ? 'Tous les projets' : 'كل المشاريع'}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{lang === 'fr' ? 'Projets livrés' : 'مشاريع تم تسليمها'}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{lang === 'fr' ? 'Projets en cours' : 'مشاريع قيد الإنجاز'}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-8 text-secondary uppercase tracking-widest text-xs">{TRANSLATIONS[lang].nav.offers}</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">{lang === 'fr' ? 'Appartements' : 'شقق'}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{lang === 'fr' ? 'Locaux commerciaux' : 'محلات تجارية'}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{lang === 'fr' ? 'Villas' : 'فيلات'}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-8 text-secondary uppercase tracking-widest text-xs">Services</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">{lang === 'fr' ? 'Financement' : 'التمويل'}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{lang === 'fr' ? 'Visite virtuelle' : 'زيارة افتراضية'}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{lang === 'fr' ? 'Espace client' : 'فضاء الزبائن'}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-8 text-secondary uppercase tracking-widest text-xs">Contact</h4>
            <ul className="space-y-4 text-white/60 text-sm font-mono">
              <li>+213 05 50 00 00 00</li>
              <li>contact@immo-algerie.dz</li>
              <li className="font-sans">{TRANSLATIONS[lang].contact.details.address}</li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-white/30">
          <p>{t.rights}</p>
          <p className="text-center md:text-right max-w-md">{t.legal}</p>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => (
  <a 
    href="https://wa.me/213550000001" 
    target="_blank" 
    rel="noopener noreferrer"
    className="fixed bottom-8 right-8 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
  >
    <MessageCircle size={32} />
  </a>
);

// --- Main App ---

export default function App() {
  const [lang, setLang] = useState<Language>('fr');

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className={cn("min-h-screen", lang === 'ar' ? "font-display" : "font-sans")}>
      <Navbar lang={lang} setLang={setLang} />
      
      <main>
        <Hero lang={lang} />
        <SearchWidget lang={lang} />
        <IntentCards lang={lang} />
        <ProjectGrid lang={lang} />
        <Localities lang={lang} />
        <Financing lang={lang} />
        <Diaspora lang={lang} />
        
        {/* Virtual Tour Section */}
        <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
          <img 
            src="https://picsum.photos/seed/virtual-tour/1920/1080" 
            alt="Virtual Tour" 
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/60 backdrop-blur-[2px]" />
          <div className="relative z-10 text-center container-custom">
            <span className="inline-block bg-secondary text-white px-4 py-1 rounded-full text-xs font-bold tracking-widest mb-6">
              VISITE VIRTUELLE 360°
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 max-w-4xl mx-auto leading-tight">
              {lang === 'fr' 
                ? 'Visitez nos appartements depuis votre canapé' 
                : 'قم بزيارة شققنا وأنت مرتاح في أريكتك'}
            </h2>
            <button className="bg-secondary hover:bg-secondary/90 text-white px-10 py-5 rounded-full font-bold text-lg shadow-2xl transition-all flex items-center justify-center gap-3 mx-auto">
              <Youtube size={24} />
              {lang === 'fr' ? 'Lancer la visite virtuelle' : 'ابدأ الزيارة الافتراضية'}
            </button>
          </div>
        </section>

        <Blog lang={lang} />
        <Testimonials lang={lang} />
        
        {/* FAQ Section */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">
                {lang === 'fr' ? 'Questions fréquentes' : 'الأسئلة الشائعة'}
              </h2>
            </div>
            <div className="max-w-3xl mx-auto space-y-4">
              {[
                { 
                  q: { fr: 'Comment réserver un appartement ?', ar: 'كيف أحجز شقة؟' },
                  a: { fr: 'La réservation se fait via un contrat de réservation préliminaire et le versement d\'un acompte.', ar: 'يتم الحجز عبر عقد حجز أولي ودفع تسبيق.' }
                },
                { 
                  q: { fr: 'Puis-je payer par crédit CNEP ?', ar: 'هل يمكنني الدفع عبر قرض كناب؟' },
                  a: { fr: 'Oui, nous sommes conventionnés avec la CNEP-Banque ainsi que d\'autres banques nationales.', ar: 'نعم، لدينا اتفاقيات مع كناب-بنك وبنوك وطنية أخرى.' }
                },
                { 
                  q: { fr: 'Je suis à l\'étranger, puis-je acheter par procuration ?', ar: 'أنا في الخارج، هل يمكنني الشراء بوكالة؟' },
                  a: { fr: 'Absolument. Nous acceptons les procurations notariées établies auprès des consulats d\'Algérie.', ar: 'بالتأكيد. نحن نقبل الوكالات الموثقة لدى القنصليات الجزائرية.' }
                }
              ].map((faq, i) => (
                <details key={i} className="group bg-accent/30 rounded-2xl overflow-hidden border border-gray-100">
                  <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-primary list-none">
                    {faq.q[lang]}
                    <ChevronDown size={20} className="group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                    {faq.a[lang]}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Contact lang={lang} />
      </main>

      <Footer lang={lang} />
      <WhatsAppButton />
    </div>
  );
}
