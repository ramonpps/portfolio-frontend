import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getExperiences } from '../services/api';
import { User, Heart, Star } from 'lucide-react';

export default function PersonalExperience() {
  const { t } = useTranslation();
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getExperiences().then(res => setExperiences((res.data || []).filter(e => e.category === 'personal'))).finally(() => setLoading(false));
  }, []);

  return (
    <main className="pt-32 pb-20 px-8 md:px-24 min-h-screen bg-[#f9f7f2]">
      <div className="max-w-7xl mx-auto mb-20 border-l-4 border-ruby-brand pl-8 py-2">
        <div className="flex items-center gap-4 text-ruby-brand mb-4"><Heart size={32} /><span className="text-xs font-black uppercase tracking-[0.4em]">Life & Volunteering</span></div>
        <h1 className="text-5xl md:text-6xl font-black text-[#1a1a1a] uppercase italic tracking-tighter mb-4">{t('pages.pers_exp.title')}</h1>
        <p className="text-xl text-[#666] font-serif italic max-w-2xl">{t('pages.pers_exp.subtitle')}</p>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {loading ? <p className="opacity-50">{t('pages.common.loading')}</p> : experiences.map((exp) => (
            <div key={exp.id} className="relative bg-[#f0ece4] p-10 rounded-sm border border-black/5 flex flex-col justify-between hover:bg-white hover:shadow-xl transition-all duration-500">
               <div className="absolute top-0 right-0 p-6 opacity-5 text-ruby-brand"><Star size={100} /></div>
               <div><h3 className="font-bold text-2xl text-[#1a1a1a] mb-2">{exp.title}</h3><span className="block text-xs font-black uppercase tracking-widest text-ruby-brand mb-6">{exp.company_institution}</span><p className="text-gray-600 leading-relaxed font-light">{exp.description}</p></div>
               <div className="mt-8 pt-6 border-t border-black/5 flex items-center gap-2 opacity-40 font-mono text-xs"><User size={14} /><span>Personal Initiative</span></div>
            </div>
          ))}
      </div>
    </main>
  );
}