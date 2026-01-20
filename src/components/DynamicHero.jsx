import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

export default function DynamicHero() {
  const [state, setState] = useState('coding');
  const [showHeart, setShowHeart] = useState(false);

  useEffect(() => {
    const cycle = setInterval(() => {
      const states = ['coding', 'picking', 'petting'];
      const nextState = states[Math.floor(Math.random() * states.length)];
      setState(nextState);

      if (nextState === 'petting') {
        setTimeout(() => setShowHeart(true), 1200);
        setTimeout(() => setShowHeart(false), 3200);
      }
    }, 7000);
    return () => clearInterval(cycle);
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-16 px-4">
      
      {/* BLOCO ESQUERDA: JARDIM EDITORIAL */}
      <div className="relative h-[450px] bg-[#eef2f3] rounded-2xl overflow-hidden border border-black/5 shadow-inner group">
        
        {/* Sky & Sun */}
        <div className="absolute top-8 right-8 w-16 h-16 bg-yellow-200 rounded-full blur-2xl opacity-60 animate-pulse"></div>
        
        {/* Pé de Uva (Asset Aprimorado) */}
        <div className="absolute bottom-0 left-0 w-32 h-64 flex flex-col items-center">
          <svg width="80" height="240" viewBox="0 0 80 240" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 240V40" stroke="#5D4037" strokeWidth="6" strokeLinecap="round"/>
            <path d="M40 60C60 60 75 40 75 40M40 80C20 80 5 60 5 60" stroke="#5D4037" strokeWidth="4" strokeLinecap="round"/>
            <circle cx="40" cy="40" r="35" fill="#2E7D32" fillOpacity="0.8"/>
            {/* Cachos de Uva Ruby */}
            <g className={state === 'picking' ? 'animate-bounce' : ''}>
              <circle cx="35" cy="50" r="4" fill="#630d16"/>
              <circle cx="45" cy="50" r="4" fill="#630d16"/>
              <circle cx="40" cy="58" r="4" fill="#630d16"/>
            </g>
          </svg>
        </div>

        {/* Mesa Workstation (Asset Aprimorado) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-48">
          <div className="h-3 w-full bg-[#d7ccc8] rounded-full shadow-sm"></div>
          <div className="flex justify-between px-6 -mt-10">
            {/* Jarro de Água */}
            <div className="w-4 h-8 bg-blue-100/40 border border-blue-200 rounded-t-lg relative overflow-hidden">
               <div className="absolute bottom-0 w-full h-1/2 bg-blue-300/30 animate-wave"></div>
            </div>
            {/* High-End Notebook */}
            <div className={`w-14 h-1 bg-[#2c3e50] rounded-t-sm self-end mb-2 transition-all ${state === 'coding' ? 'h-8 bg-[#34495e]' : ''}`}>
               {state === 'coding' && <div className="w-full h-full bg-ruby-brand/10 animate-pulse"></div>}
            </div>
          </div>
        </div>

        {/* Personagem: Ramon (Ilustração Vetorial) */}
        <div className={`absolute bottom-6 transition-all duration-[2500ms] cubic-bezier(0.4, 0, 0.2, 1)
          ${state === 'coding' ? 'left-1/2 -translate-x-1/2' : ''}
          ${state === 'picking' ? 'left-12' : ''}
          ${state === 'petting' ? 'right-28' : ''}
        `}>
          <svg width="60" height="100" viewBox="0 0 60 100" className="drop-shadow-lg">
            {/* Cabeça */}
            <circle cx="30" cy="20" r="12" fill="#f1c27d"/>
            {/* Tronco Estilizado */}
            <path d="M15 35C15 35 10 90 10 95H50C50 90 45 35 45 35H15Z" fill="#630d16"/>
            {/* Braços Animados */}
            <path d={state === 'coding' ? "M15 45L5 55M45 45L55 55" : "M15 45L15 70M45 45L45 70"} 
                  stroke="#f1c27d" strokeWidth="4" strokeLinecap="round" className="animate-pulse"/>
          </svg>
        </div>

        {/* Animais: Dog & Tortoise (Assets Aprimorados) */}
        <div className="absolute bottom-6 right-6 flex items-end gap-4">
          {showHeart && <Heart className="absolute -top-12 left-2 text-ruby-brand animate-ping fill-current" size={20} />}
          
          {/* Cachorro */}
          <svg width="45" height="40" viewBox="0 0 45 40">
            <rect x="5" y="15" width="30" height="20" rx="10" fill="#8d6e63"/>
            <circle cx="35" cy="15" r="8" fill="#8d6e63"/>
            <path d="M38 10L42 20" stroke="#5d4037" strokeWidth="3" strokeLinecap="round"/>
            <circle cx="38" cy="14" r="1.5" fill="black"/> {/* Olho */}
          </svg>

          {/* Jabuti */}
          <svg width="35" height="20" viewBox="0 0 35 20">
            <path d="M5 20C5 10 25 10 25 20" fill="#2e7d32" stroke="#1b5e20" strokeWidth="2"/>
            <circle cx="28" cy="16" r="4" fill="#4caf50"/>
          </svg>
        </div>
        
        {/* Ground Floor */}
        <div className="absolute bottom-0 w-full h-6 bg-gradient-to-t from-green-100 to-transparent"></div>
      </div>

      {/* BLOCO CENTRAL: ECOSSISTEMA RAILS */}
      <div className="bg-[#fdfcf9] rounded-2xl border border-black/5 flex flex-col items-center justify-center p-8 text-center group transition-all hover:border-ruby-brand/20">
         <div className="w-20 h-20 bg-ruby-brand/5 rounded-full mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
            <div className="w-10 h-10 border-4 border-ruby-brand border-t-transparent rounded-full animate-spin"></div>
         </div>
         <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-ruby-brand mb-2">Backend Integrity</h4>
         <p className="text-xs text-slate-400 italic">Sincronizando modelos, controllers e arquitetura de dados em tempo real.</p>
      </div>

      {/* BLOCO DIREITA: FRONTEND FLUIDITY */}
      <div className="bg-[#fdfcf9] rounded-2xl border border-black/5 flex flex-col items-center justify-center p-8 text-center group transition-all hover:border-blue-400/20">
         <div className="w-20 h-20 bg-blue-50 rounded-full mb-6 flex items-center justify-center group-hover:rotate-12 transition-transform">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
               <circle cx="20" cy="20" r="18" stroke="#0ea5e9" strokeWidth="1" strokeDasharray="4 4" className="animate-spin-slow"/>
               <rect x="12" y="12" width="16" height="16" rx="2" fill="#0ea5e9" fillOpacity="0.2" stroke="#0ea5e9"/>
            </svg>
         </div>
         <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-blue-500 mb-2">Interface Precision</h4>
         <p className="text-xs text-slate-400 italic">Garantindo que cada transição e estado de UI transmita confiança ao usuário.</p>
      </div>
    </div>
  );
}