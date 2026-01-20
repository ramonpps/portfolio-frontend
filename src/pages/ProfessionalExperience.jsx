import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getExperiences } from '../services/api';
import { Briefcase, Calendar } from 'lucide-react';

export default function ProfessionalExperience() {
  const { t } = useTranslation();
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getExperiences().then(res => setExperiences((res.data || []).filter(e => e.category === 'professional'))).finally(() => setLoading(false));
  }, []);

  return (
    <main className="pt-32 pb-20 px-8 md:px-24 min-h-screen bg-[#f0ece4]">
      <div className="max-w-4xl mx-auto mb-24 text-center">
        <div className="inline-flex items-center gap-3 text-ruby-brand mb-6 p-3 bg-ruby-brand/5 rounded-full px-6"><Briefcase size={20} /><span className="text-[10px] font-black uppercase tracking-[0.3em]">Timeline Archive</span></div>
        <h1 className="text-5xl md:text-7xl font-black text-[#1a1a1a] uppercase italic tracking-tighter leading-none mb-6">{t('pages.pro_exp.title')}</h1>
        <p className="text-xl text-[#666] font-serif italic">{t('pages.pro_exp.subtitle')}</p>
      </div>
      <div className="max-w-4xl mx-auto space-y-12">
        {loading ? <p className="text-center opacity-50">{t('pages.common.loading')}</p> : experiences.map((exp) => (
            <div key={exp.id} className="group relative pl-12 border-l border-black/10 hover:border-ruby-brand transition-colors duration-500">
              <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-ruby-brand rounded-full ring-4 ring-[#f0ece4] group-hover:scale-125 transition-transform"></div>
              <div className="bg-white p-8 rounded-sm shadow-sm border border-black/5 hover:shadow-lg transition-all">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-2">
                  <h3 className="font-bold text-2xl text-[#1a1a1a] uppercase tracking-tight">{exp.title}</h3>
                  <div className="flex items-center gap-2 text-xs font-mono text-ruby-brand bg-ruby-brand/5 px-3 py-1.5 rounded border border-ruby-brand/10"><Calendar size={12} />{new Date(exp.start_date).getFullYear()} — {exp.end_date ? new Date(exp.end_date).getFullYear() : t('pages.common.present')}</div>
                </div>
                <div className="flex items-center gap-2 mb-6 text-xs font-black uppercase tracking-widest text-[#4a4a4a]"><Briefcase size={14} />{exp.company_institution}</div>
                <p className="text-lg text-gray-600 font-light leading-relaxed border-t border-black/5 pt-6">{exp.description}</p>
              </div>
            </div>
          ))}
      </div>
    </main>
  );
}