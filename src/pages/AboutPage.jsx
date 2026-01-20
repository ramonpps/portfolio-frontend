import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getProfile } from '../services/api';
import { getIcon } from '../utils/iconMap';
import { Terminal } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';

export default function AboutPage() {
  const { t, i18n } = useTranslation();
  const [data, setData] = useState({ bio: "", skills: [] });
  const [loading, setLoading] = useState(true);

  // Busca a bio e as skills do backend
  useEffect(() => {
    setLoading(true);
    getProfile()
      .then(res => {
        setData({
          bio: res.data.bio || "",
          skills: res.data.skills || []
        });
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [i18n.language]);

  // Componente de Grupo de Skills Dinâmico
  const SkillGroup = ({ group }) => {
    // Transforma a string do banco no Ícone React correto
    const Icon = getIcon(group.icon);
    
    return (
      <div className="bg-white p-6 md:p-8 border border-black/5 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
        <div className="flex items-center gap-3 mb-6 text-ruby-brand">
          <Icon size={24} />
          <h3 className="font-bold uppercase tracking-widest text-xs md:text-sm text-[#1a1a1a]">
            {group.title}
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {group.items.map(s => (
            <span key={s} className="px-3 py-1 bg-[#f4f1ea] text-[10px] md:text-xs font-mono font-medium text-[#666] border border-black/5 rounded-sm">
              {s}
            </span>
          ))}
        </div>
      </div>
    );
  };

  return (
    <main className="pt-28 pb-20 px-6 md:px-24 min-h-screen bg-[#f0ece4]">
      <div className="max-w-7xl mx-auto">
        
        {/* SECTION 1: HEADER & RESUMO */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-center">
          
          {/* Coluna Esquerda: Identidade Visual (Foto + Nome) */}
          <div className="lg:col-span-4 flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="relative mb-8 group">
              <div className="absolute inset-0 rounded-full border-2 border-ruby-brand translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform"></div>
              <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-[#f0ece4] relative z-10 shadow-xl bg-gray-200">
                <img 
                  src="/profile.jpg" 
                  alt="Ramon Santos" 
                  className="w-full h-full object-cover"
                  onError={(e) => {e.target.style.display='none'; e.target.nextSibling.style.display='flex'}} 
                />
                <div className="hidden w-full h-full items-center justify-center bg-gray-300 text-gray-500 font-black text-4xl">
                  RP
                </div>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-black text-[#1a1a1a] tracking-tight leading-tight mb-2">
              Ramon Pedro <br /> Pereira Santos
            </h1>
            <span className="text-ruby-brand font-bold uppercase tracking-[0.2em] text-xs md:text-sm">
              Desenvolvedor de Software | Fullstack
            </span>
          </div>

          {/* Coluna Direita: Box "Sobre Mim" */}
          <div className="lg:col-span-8">
            <div className="relative bg-white p-8 md:p-12 rounded-sm shadow-lg border border-black/5 min-h-[300px]">
              <div className="absolute -top-6 -left-4 bg-ruby-brand text-white p-3 rounded-sm shadow-md">
                 <Terminal size={24} />
              </div>
              
              <h2 className="text-2xl font-black text-[#1a1a1a] uppercase italic tracking-tighter mb-6 ml-2">
                {t('nav.about')} <span className="text-ruby-brand">.</span>
              </h2>

              <div className="prose prose-lg text-gray-600 font-serif leading-loose whitespace-pre-line">
                {loading ? (
                  // Spinner Local apenas na caixa de texto
                  <div className="flex justify-center items-center h-40">
                    <LoadingSpinner />
                  </div>
                ) : (
                  <p className="animate-in fade-in duration-500">
                    {data.bio || "⚠️ O perfil não foi encontrado. Verifique se a rota '/api/v1/profile' existe e se rodou 'rails db:seed'."}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: ARSENAL TÉCNICO (Totalmente Dinâmico) */}
        <div className="border-t border-black/10 pt-16">
          <div className="flex items-center gap-4 mb-10">
            <span className="w-12 h-1 bg-ruby-brand"></span>
            <h2 className="text-xl font-black text-[#1a1a1a] uppercase tracking-[0.3em]">
              Tech Stack & Arsenal
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {loading ? (
               <div className="col-span-3 flex justify-center py-12">
                 <LoadingSpinner />
               </div>
            ) : (
               data.skills.length > 0 ? (
                 data.skills.map((group, idx) => (
                   <SkillGroup key={idx} group={group} />
                 ))
               ) : (
                 <p className="col-span-3 text-center opacity-50 italic">
                   Nenhuma skill cadastrada no banco de dados.
                 </p>
               )
            )}
          </div>
        </div>

      </div>
    </main>
  );
}