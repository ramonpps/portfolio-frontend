import React, { useEffect, useState, useMemo } from 'react';
import { useTranslation, Trans } from 'react-i18next';
import Lottie from "lottie-react";
import { motion, AnimatePresence } from "framer-motion";
import { getProjects, getExperiences, getProfile } from '../services/api';
import { getIcon } from '../utils/iconMap';
import ProjectCard from '../components/ProjectCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { MoveRight, Code, Briefcase, GraduationCap, User, FileText, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import foxAnimation from "../assets/lottie/Fox-Programmer.json"; 

const FoxLottie = React.memo(() => (
  <div className="relative h-full w-full">
    <Lottie 
      animationData={foxAnimation} 
      loop={true} 
      style={{ height: '100%', width: '100%' }}
      rendererSettings={{ preserveAspectRatio: 'xMidYMid slice' }}
    />
  </div>
));

const SummarySection = ({ id, title, icon: Icon, bgColor, children, linkTo, linkLabel }) => (
  <section id={id} className={`py-24 px-8 md:px-24 border-b border-black/5 ${bgColor}`}>
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-baseline gap-6 mb-12">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-ruby-brand/10 rounded-lg text-ruby-brand">
            <Icon size={24} />
          </div>
          <h3 className="text-3xl font-black italic tracking-tighter text-[#1a1a1a] uppercase">
            {title}
          </h3>
        </div>
        {linkTo && (
          <Link to={linkTo} className="text-[10px] font-bold uppercase tracking-[0.4em] text-ruby-brand hover:underline flex items-center gap-2 group">
            {linkLabel} <MoveRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        )}
      </div>
      {children}
    </div>
  </section>
);

export default function Home() {
  const { t, i18n } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [phraseIndex, setPhraseIndex] = useState(0);

  // Estados dos dados
  const [acadProjects, setAcadProjects] = useState([]);
  const [persProjects, setPersProjects] = useState([]);
  const [proExperiences, setProExperiences] = useState([]);
  const [persExperiences, setPersExperiences] = useState([]);
  
  // Estados do Perfil e Skills
  const [aboutBio, setAboutBio] = useState("");
  const [skillGroups, setSkillGroups] = useState([]);

  const dynamicPhrases = useMemo(() => t('hero.phrases', { returnObjects: true }), [t, i18n.language]);

  useEffect(() => {
    let isMounted = true;

    async function fetchData() {
      try {
        const [projRes, expRes, profileRes] = await Promise.all([
          getProjects(), 
          getExperiences(),
          getProfile()
        ]);
        
        if (isMounted) {
          setAcadProjects((projRes.data || []).filter(p => p.category === 'academic').slice(0, 2));
          setPersProjects((projRes.data || []).filter(p => p.category === 'personal').slice(0, 2));
          setProExperiences((expRes.data || []).filter(e => e.category === 'professional').slice(0, 2));
          setPersExperiences((expRes.data || []).filter(e => e.category === 'personal').slice(0, 2));
          
          setAboutBio(profileRes.data.bio || "");
          setSkillGroups(profileRes.data.skills || []);
          
          setLoading(false);
        }
      } catch (err) {
        console.error("Erro ao carregar dados:", err);
        if (isMounted) setLoading(false);
      }
    }
    fetchData();

    const interval = setInterval(() => {
      if (isMounted) setPhraseIndex((prev) => (prev + 1) % 4);
    }, 4000); 

    return () => { isMounted = false; clearInterval(interval); };
  }, [i18n.language]);

  const Divider = ({ colorClass = "bg-ruby-brand/20" }) => (
    <div className={`w-[90%] mx-auto h-px ${colorClass}`}></div>
  );

  const renderBioSummary = () => {
    if (!aboutBio) return null;
    const limit = 320; 
    const isLong = aboutBio.length > limit;
    const textToShow = isLong ? aboutBio.substring(0, limit) : aboutBio;

    return (
      <div className="text-lg md:text-xl font-light leading-relaxed text-[#4a4a4a] text-justify md:text-left animate-in fade-in duration-500">
        {textToShow}
        {isLong && <span className="text-gray-400 tracking-widest">... </span>}
        
        <Link 
          to="/about" 
          className="inline-flex items-center gap-1 ml-2 font-bold text-ruby-brand uppercase tracking-widest text-[10px] border-b border-ruby-brand/30 hover:border-ruby-brand hover:text-[#1a1a1a] transition-all transform translate-y-[-1px]"
        >
          {t('sections.view_all')} <ArrowRight size={10} />
        </Link>
      </div>
    );
  };

  return (
    <main className="relative pt-14 selection:bg-ruby-brand selection:text-white overflow-x-hidden">
      
      {/* 1. HERO */}
      <section id="hero" className="pt-2 pb-0 px-8 md:px-24 bg-[#e6e2d6]">
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full">
          <div className="relative z-20 flex flex-col h-[500px]"> 
            <div className="flex flex-col justify-center flex-grow">
              <h1 className="text-4xl md:text-6xl font-black text-[#1a1a1a] leading-tight tracking-tight mb-2">
                <span className="block opacity-70 font-serif italic mb-2 text-3xl md:text-4xl text-[#4a4a4a]">
                  {t('hero.prefix')}
                </span>
                <div className="h-[140px] md:h-[160px] flex items-start relative">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={phraseIndex}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="text-ruby-brand uppercase italic leading-none block absolute top-0 left-0 w-full"
                    >
                      {dynamicPhrases[phraseIndex] || dynamicPhrases[0]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </h1>
            </div>
            <div className="mt-auto pb-10 pl-8 border-l-4 border-ruby-brand/40">
              <p className="text-2xl md:text-3xl text-[#5c5c5c] font-light leading-snug max-w-lg font-serif italic">
                <Trans i18nKey="hero.description" components={{ 1: <span className="font-medium text-ruby-brand" /> }} />
              </p>
            </div>
          </div>
          <div className="relative hidden lg:block h-[500px] w-full">
             <div className="relative z-10 h-full"><FoxLottie /></div>
          </div>
        </div>
      </section>
      
      <Divider colorClass="bg-ruby-brand/30" />

      {/* 2. RESUMO SOBRE (LAYOUT COM CAIXA BRANCA ESTILIZADA) */}
      <section id="resumo-sobre" className="py-12 px-8 md:px-24 border-b border-black/5 bg-[#f0ece4]">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            
            {/* Coluna Esquerda: Texto + Botão (COM SPINNER E HEADER FLUTUANTE) */}
            <div className="lg:col-span-7 pt-8"> 
               <div className="relative bg-white p-8 md:p-10 rounded-sm shadow-sm border border-black/5 min-h-[200px]">
                 
                 {/* Ícone Decorativo (No vértice) + Título (Flutuando Acima) */}
                 <div className="absolute -top-3 -left-3 flex items-center gap-3 z-10">
                    <div className="bg-ruby-brand text-white p-2 rounded-sm shadow-md transform -rotate-3">
                        <User size={18} />
                    </div>
                    {/* MODIFICADO: Fonte maior (text-sm) e subindo para fora da caixa (relative -top-5) */}
                    <span className="text-ruby-brand font-black uppercase tracking-[0.2em] text-sm relative -top-5">
                        {t('nav.about')}
                    </span>
                 </div>
                 
                 {loading ? (
                   <div className="flex justify-center items-center h-32">
                     <LoadingSpinner />
                   </div>
                 ) : (
                   renderBioSummary()
                 )}
               </div>
            </div>

            {/* Coluna Direita: Tech Stacks (COM SPINNER) */}
            <div className="lg:col-span-5 flex flex-col gap-5 border-l-2 border-ruby-brand/10 pl-8 min-h-[200px] justify-center mt-6 lg:mt-0">
               {loading ? (
                 <div className="flex justify-center">
                   <LoadingSpinner />
                 </div>
               ) : (
                 <>
                   {skillGroups.slice(0, 3).map((group, idx) => {
                     const IconComponent = getIcon(group.icon);
                     return (
                       <div key={idx} className="group animate-in fade-in slide-in-from-right-4 duration-700" style={{ animationDelay: `${idx * 100}ms` }}>
                         <div className="flex items-center gap-2 mb-2">
                           <IconComponent size={16} className="text-ruby-brand opacity-80" />
                           <h4 className="text-[11px] font-black uppercase tracking-widest text-[#1a1a1a]">
                             {group.title}
                           </h4>
                         </div>
                         <div className="flex flex-wrap gap-x-2 gap-y-1.5">
                           {group.items.slice(0, 6).map(skill => (
                             <span key={skill} className="text-[10px] font-mono text-gray-500 bg-white px-2 py-0.5 rounded-sm border border-black/5">
                               {skill}
                             </span>
                           ))}
                           {group.items.length > 6 && <span className="text-[10px] text-ruby-brand font-bold">...</span>}
                         </div>
                       </div>
                     )
                   })}
                   {skillGroups.length === 0 && <p className="text-xs opacity-50">Carregando tecnologias...</p>}
                 </>
               )}
            </div>

          </div>
        </div>
      </section>

      <Divider colorClass="bg-black/5" />

      {/* 3. PROJETOS ACADÊMICOS */}
      <SummarySection id="resumo-acad" title={t('sections.projects_academic')} icon={GraduationCap} bgColor="bg-[#f9f7f2]" linkTo="/projects/academic" linkLabel={t('sections.view_all')}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {loading ? (
            <div className="col-span-2 flex justify-center py-12"><LoadingSpinner /></div>
          ) : (
            <>
              {acadProjects.map(p => (
                <div className="bg-white p-6 rounded-sm shadow-sm border border-black/5 hover:border-ruby-brand/30 transition-all" key={p.id}>
                   <ProjectCard project={p} />
                </div>
              ))}
              {acadProjects.length === 0 && <p className="italic opacity-50">{t('sections.empty')}</p>}
            </>
          )}
        </div>
      </SummarySection>

      <Divider colorClass="bg-black/5" />

      {/* 4. PROJETOS PESSOAIS */}
      <SummarySection id="resumo-pessoal" title={t('sections.projects_personal')} icon={Code} bgColor="bg-[#ebe7de]" linkTo="/projects/personal" linkLabel={t('sections.view_all')}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {loading ? (
            <div className="col-span-2 flex justify-center py-12"><LoadingSpinner /></div>
          ) : (
            <>
              {persProjects.map(p => (
                <div className="bg-white/80 p-6 rounded-sm shadow-sm border border-black/5 hover:border-ruby-brand/30 transition-all" key={p.id}>
                   <ProjectCard project={p} />
                </div>
              ))}
              {persProjects.length === 0 && <p className="italic opacity-50">{t('sections.empty')}</p>}
            </>
          )}
        </div>
      </SummarySection>

      <Divider colorClass="bg-black/5" />

      {/* 5. EXP PROFISSIONAL */}
      <SummarySection id="resumo-exp-pro" title={t('sections.exp_pro_title')} icon={Briefcase} bgColor="bg-[#f0ece4]" linkTo="/experience/professional" linkLabel={t('sections.view_all')}>
         <div className="space-y-8">
            {loading ? (
               <div className="flex justify-center py-12"><LoadingSpinner /></div>
            ) : (
              <>
                {proExperiences.map(exp => (
                   <div key={exp.id} className="group border-l-2 border-ruby-brand/20 pl-6 hover:border-ruby-brand transition-colors">
                      <h4 className="text-2xl font-bold text-[#1a1a1a]">{exp.title}</h4>
                      <div className="flex justify-between items-center mt-2 mb-4">
                         <span className="text-xs font-black uppercase tracking-widest text-ruby-brand">{exp.company_institution}</span>
                         <span className="text-xs font-mono opacity-60">{new Date(exp.start_date).getFullYear()}</span>
                      </div>
                      <p className="text-sm text-[#4a4a4a] line-clamp-2">{exp.description}</p>
                   </div>
                ))}
                {proExperiences.length === 0 && <p className="italic opacity-50">{t('sections.empty')}</p>}
              </>
            )}
         </div>
      </SummarySection>

      <Divider colorClass="bg-black/5" />

      {/* 6. EXP PESSOAL */}
      <SummarySection id="resumo-exp-pers" title={t('sections.exp_pers_title')} icon={User} bgColor="bg-[#f9f7f2]" linkTo="/experience/personal" linkLabel={t('sections.view_all')}>
         <div className="space-y-8">
            {loading ? (
               <div className="flex justify-center py-12"><LoadingSpinner /></div>
            ) : (
              <>
                {persExperiences.map(exp => (
                   <div key={exp.id} className="relative bg-white p-6 rounded-sm shadow-sm border border-black/5">
                      <h4 className="text-xl font-bold text-[#1a1a1a]">{exp.title}</h4>
                      <p className="text-xs uppercase tracking-widest text-[#666] mt-1 mb-4">{exp.company_institution}</p>
                      <p className="text-sm text-[#4a4a4a]">{exp.description}</p>
                   </div>
                ))}
                {persExperiences.length === 0 && <p className="italic opacity-50">{t('sections.empty')}</p>}
              </>
            )}
         </div>
      </SummarySection>

      <Divider colorClass="bg-black/5" />

      {/* 7. CV */}
      <SummarySection id="resumo-cv" title={t('sections.cv_title')} icon={FileText} bgColor="bg-[#ebe7de]" linkTo="/resumes" linkLabel={t('sections.view_all')}>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a href="https://github.com/ramonpps" target="_blank" rel="noreferrer" className="flex items-center justify-between p-6 bg-white/50 border border-black/5 hover:bg-white hover:border-ruby-brand/50 transition-all group cursor-pointer">
              <span className="font-bold text-[#1a1a1a] uppercase tracking-widest text-sm">GitHub</span>
              <MoveRight size={16} className="text-ruby-brand group-hover:translate-x-2 transition-transform" />
            </a>
            <a href="#" className="flex items-center justify-between p-6 bg-white/50 border border-black/5 hover:bg-white hover:border-ruby-brand/50 transition-all group cursor-pointer">
              <span className="font-bold text-[#1a1a1a] uppercase tracking-widest text-sm">Lattes</span>
              <MoveRight size={16} className="text-ruby-brand group-hover:translate-x-2 transition-transform" />
            </a>
            <a href="https://www.linkedin.com/in/ramonpps/" target="_blank" rel="noreferrer" className="flex items-center justify-between p-6 bg-white/50 border border-black/5 hover:bg-white hover:border-ruby-brand/50 transition-all group cursor-pointer">
              <span className="font-bold text-[#1a1a1a] uppercase tracking-widest text-sm">LinkedIn</span>
              <MoveRight size={16} className="text-ruby-brand group-hover:translate-x-2 transition-transform" />
            </a>
         </div>
      </SummarySection>

      <Divider colorClass="bg-black/5" />

      {/* 8. CONTATO */}
      <SummarySection id="resumo-contato" title={t('sections.contact_title')} icon={Mail} bgColor="bg-[#e6e2d6]" linkTo="/contact" linkLabel={t('sections.view_all')}>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-2">
               <span className="text-[10px] font-black uppercase tracking-[0.2em] text-ruby-brand">Email</span>
               <span className="text-2xl md:text-3xl font-serif italic text-[#1a1a1a]">ramon.ppsantos@hotmail.com</span>
            </div>
         </div>
      </SummarySection>

      {/* FOOTER */}
      <footer className="bg-ruby-brand text-bg-paper py-12 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col items-center md:items-start gap-2">
               <span className="text-[12px] font-black tracking-[0.3em] uppercase italic">
                 Ramon Santos <span className="opacity-50 mx-2">•</span> Dev
               </span>
               <span className="text-[9px] font-mono uppercase tracking-widest opacity-80">
                 Software Engineer & Solutions Architect
               </span>
            </div>
            <div className="flex gap-8 text-[10px] font-bold uppercase tracking-[0.2em]">
               <Link to="/projects/academic" className="hover:opacity-70 transition-opacity">Projetos</Link>
               <Link to="/experience/professional" className="hover:opacity-70 transition-opacity">Carreira</Link>
               <Link to="/contact" className="hover:opacity-70 transition-opacity">Contato</Link>
            </div>
            <div className="text-[9px] font-mono opacity-50 uppercase tracking-widest">
              &copy; 2026 Rio de Janeiro, BR
            </div>
          </div>
      </footer>
    </main>
  );
}