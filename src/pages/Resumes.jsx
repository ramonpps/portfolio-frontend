import React from 'react';
import { useTranslation } from 'react-i18next';
import { FileText, Download, Globe, Linkedin, Github } from 'lucide-react';

export default function Resumes() {
  const { t } = useTranslation();
  const resumes = [
    { title: "LinkedIn Profile", type: "Digital", url: "https://linkedin.com", icon: Linkedin },
    { title: "Lattes CV", type: "Academic", url: "http://lattes.cnpq.br", icon: Globe },
    { title: "GitHub Portfolio", type: "Technical", url: "https://github.com", icon: Github },
    { title: "Full Resume (PDF)", type: "Document", url: "#", icon: Download, highlight: true }
  ];

  return (
    <main className="pt-32 pb-20 px-8 md:px-24 min-h-screen bg-[#ebe7de] flex items-center">
      <div className="max-w-4xl mx-auto w-full">
        <div className="text-center mb-16">
          <FileText size={48} className="mx-auto text-ruby-brand mb-6 opacity-80" />
          <h1 className="text-5xl md:text-6xl font-black text-[#1a1a1a] uppercase italic tracking-tighter mb-4">{t('pages.resumes.title')}</h1>
          <p className="text-xl text-[#666] font-serif italic">{t('pages.resumes.subtitle')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resumes.map((item, idx) => (
            <a key={idx} href={item.url} target="_blank" rel="noreferrer" className={`flex items-center justify-between p-8 rounded-sm border transition-all duration-300 group ${item.highlight ? 'bg-ruby-brand text-white border-ruby-brand shadow-lg hover:bg-ruby-brand/90' : 'bg-white text-[#1a1a1a] border-black/5 hover:border-ruby-brand'}`}>
              <div className="flex items-center gap-4"><item.icon size={24} className={item.highlight ? "text-white" : "text-ruby-brand"} /><div><h3 className="font-bold uppercase tracking-widest text-sm">{item.title}</h3><span className={`text-[10px] font-mono uppercase opacity-60 ${item.highlight ? 'text-white' : 'text-gray-500'}`}>{item.type}</span></div></div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}