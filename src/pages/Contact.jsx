import React from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, MessageCircle, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const { t } = useTranslation();
  return (
    <main className="pt-32 pb-20 px-8 md:px-24 min-h-screen bg-[#e6e2d6] flex items-center">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <div className="mb-12 border-l-4 border-ruby-brand pl-8"><h1 className="text-6xl font-black text-[#1a1a1a] uppercase italic tracking-tighter mb-6">{t('pages.contact.title')}</h1><p className="text-2xl text-[#5c5c5c] font-serif italic">{t('pages.contact.subtitle')}</p></div>
          <div className="space-y-10">
            <div className="flex items-start gap-6"><div className="p-4 bg-white rounded-full shadow-sm text-ruby-brand"><Mail size={24} /></div><div><span className="block text-xs font-black uppercase tracking-widest text-[#4a4a4a] mb-1">Email</span><a href="mailto:contato@ramonsantos.dev" className="text-2xl font-serif italic text-[#1a1a1a] hover:text-ruby-brand transition-colors">contato@ramonsantos.dev</a></div></div>
            <div className="flex items-start gap-6"><div className="p-4 bg-white rounded-full shadow-sm text-ruby-brand"><MessageCircle size={24} /></div><div><span className="block text-xs font-black uppercase tracking-widest text-[#4a4a4a] mb-1">WhatsApp</span><span className="text-2xl font-serif italic text-[#1a1a1a]">+55 21 99999-9999</span></div></div>
            <div className="flex items-start gap-6"><div className="p-4 bg-white rounded-full shadow-sm text-ruby-brand"><MapPin size={24} /></div><div><span className="block text-xs font-black uppercase tracking-widest text-[#4a4a4a] mb-1">Base</span><span className="text-2xl font-serif italic text-[#1a1a1a]">Rio de Janeiro, Brasil</span></div></div>
          </div>
        </div>
        <div className="bg-white p-10 md:p-16 rounded-sm shadow-2xl border border-white/20">
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div><label className="block text-xs font-black uppercase tracking-widest text-[#1a1a1a] mb-3">Nome</label><input type="text" className="w-full bg-[#f4f1ea] border-0 border-b-2 border-black/10 px-4 py-3 focus:ring-0 focus:border-ruby-brand transition-colors" placeholder="Seu nome" /></div>
            <div><label className="block text-xs font-black uppercase tracking-widest text-[#1a1a1a] mb-3">Email</label><input type="email" className="w-full bg-[#f4f1ea] border-0 border-b-2 border-black/10 px-4 py-3 focus:ring-0 focus:border-ruby-brand transition-colors" placeholder="email@exemplo.com" /></div>
            <div><label className="block text-xs font-black uppercase tracking-widest text-[#1a1a1a] mb-3">Mensagem</label><textarea rows="4" className="w-full bg-[#f4f1ea] border-0 border-b-2 border-black/10 px-4 py-3 focus:ring-0 focus:border-ruby-brand transition-colors" placeholder="Como posso ajudar?"></textarea></div>
            <button className="w-full py-4 bg-ruby-brand text-white font-bold uppercase tracking-[0.2em] hover:bg-[#1a1a1a] transition-colors flex items-center justify-center gap-2">Enviar Mensagem <Send size={16} /></button>
          </form>
        </div>
      </div>
    </main>
  );
}