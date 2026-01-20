import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getProjects } from '../services/api';
import ProjectCard from '../components/ProjectCard';
import { Code, Cpu } from 'lucide-react';

export default function PersonalProjects() {
  const { t } = useTranslation();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProjects().then(res => setProjects((res.data || []).filter(p => p.category === 'personal'))).finally(() => setLoading(false));
  }, []);

  return (
    <main className="pt-32 pb-20 px-8 md:px-24 min-h-screen bg-[#ebe7de]">
      <div className="max-w-7xl mx-auto mb-20 border-l-4 border-ruby-brand pl-8 py-2">
        <div className="flex items-center gap-4 text-ruby-brand mb-4"><Code size={32} /><span className="text-xs font-black uppercase tracking-[0.4em]">Categorized: Personal Labs</span></div>
        <h1 className="text-5xl md:text-6xl font-black text-[#1a1a1a] uppercase italic tracking-tighter mb-4">{t('pages.personal_proj.title')}</h1>
        <p className="text-xl text-[#5c5c5c] font-serif italic max-w-2xl">{t('pages.personal_proj.subtitle')}</p>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {loading ? <p className="opacity-50">{t('pages.common.loading')}</p> : projects.map(p => <div key={p.id} className="bg-[#f9f7f2] p-8 border border-black/5 shadow-sm hover:shadow-xl transition-all"><ProjectCard project={p} /></div>)}
      </div>
    </main>
  );
}