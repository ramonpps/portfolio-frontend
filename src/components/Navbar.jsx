import React from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, FileText, Github, Globe, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom'; // Importação essencial

export default function Navbar() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const Dropdown = ({ title, items }) => (
    <div className="group relative px-3 py-2 cursor-pointer">
      <div className="flex items-center gap-1.5 group-hover:opacity-80 transition-opacity font-bold text-[10px] uppercase tracking-[0.2em] text-bg-paper">
        {title} <ChevronDown size={10} className="group-hover:rotate-180 transition-transform opacity-50" />
      </div>
      <div className="absolute top-full left-0 hidden group-hover:block w-52 pt-2 z-50">
        <div className="bg-ruby-brand border border-white/10 shadow-2xl py-2 rounded-sm overflow-hidden animate-in fade-in slide-in-from-top-1">
          {items.map((item, idx) => (
            // Lógica: Se for externo usa <a>, se for interno usa <Link>
            item.external ? (
              <a 
                key={idx} 
                href={item.link} 
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 px-6 py-3 hover:bg-white/10 text-[10px] uppercase tracking-widest text-bg-paper font-bold transition-colors border-b border-white/5 last:border-0"
              >
                {item.icon}
                {item.label}
              </a>
            ) : (
              <Link 
                key={idx} 
                to={item.link} 
                className="flex items-center gap-3 px-6 py-3 hover:bg-white/10 text-[10px] uppercase tracking-widest text-bg-paper font-bold transition-colors border-b border-white/5 last:border-0"
              >
                {item.icon}
                {item.label}
              </Link>
            )
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <nav className="fixed top-0 w-full z-[100] bg-ruby-brand shadow-xl px-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-14">
        
        {/* Identidade */}
        <Link to="/" className="text-[10px] font-black tracking-[0.2em] text-bg-paper uppercase flex items-center gap-2 italic shrink-0">
          RAMON SANTOS <span className="w-1 h-1 rounded-full bg-bg-paper opacity-40"></span> DEV
        </Link>

        <div className="h-6 w-px bg-white/20 mx-4 hidden md:block"></div>

        {/* Menu Central */}
        <div className="hidden lg:flex items-center flex-grow">
          <Link to="/" className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-bg-paper hover:opacity-70">
            {t('nav.home')}
          </Link>
          <Link to="/about" className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-bg-paper hover:opacity-70">
            {t('nav.about')}
          </Link>
          
          <Dropdown title={t('nav.projects')} items={[
            { label: "Acadêmicos", link: "/projects/academic" }, // Rota Interna
            { label: "Pessoais", link: "/projects/personal" }    // Rota Interna
          ]} />

          <Dropdown title={t('nav.exp')} items={[
            { label: "Profissionais", link: "/experience/professional" }, // Rota Interna
            { label: "Pessoais", link: "/experience/personal" }          // Rota Interna
          ]} />

          <Dropdown title={t('nav.cv')} items={[
            { label: "GitHub", link: "https://github.com", icon: <Github size={12}/>, external: true },
            { label: "Ver Currículos", link: "/resumes", icon: <FileText size={12}/> } // Rota Interna
          ]} />

          <Link to="/contact" className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-bg-paper hover:opacity-70">
            {t('nav.contact')}
          </Link>
        </div>

        {/* Idiomas */}
        <div className="flex items-center gap-4 shrink-0">
          <button 
            onClick={() => changeLanguage('pt')} 
            className={`flex items-center gap-1.5 text-[9px] font-bold transition-all text-bg-paper ${i18n.language === 'pt' ? 'opacity-100 scale-105' : 'opacity-40 hover:opacity-100'}`}
          >
            <span className="text-sm">🇧🇷</span> PT
          </button>
          <button 
            onClick={() => changeLanguage('en')} 
            className={`flex items-center gap-1.5 text-[9px] font-bold transition-all text-bg-paper ${i18n.language === 'en' ? 'opacity-100 scale-105' : 'opacity-40 hover:opacity-100'}`}
          >
            <span className="text-sm">🇺🇸</span> EN
          </button>
        </div>
      </div>
    </nav>
  );
}