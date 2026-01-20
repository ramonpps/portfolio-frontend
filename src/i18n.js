import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      pt: {
        translation: {
          nav: { home: "Início", about: "Sobre", projects: "Projetos", exp: "Experiências", cv: "Currículo", contact: "Contato" },
          hero: {
            prefix: "Não é sobre código, e sim sobre...",
            phrases: ["Ecossistemas de Alta Performance.", "A Ponte entre Lógica e Emoção.", "O Futuro que Você Imagina.", "Sistemas que Performam sob Pressão."],
            description: "Descubra como <1>transformar</1> lógica complexa em impacto real."
          },
          sections: {
            // TÍTULOS RESTAURADOS PARA A HOME
            role: "Engenharia de Software",
            ecosystem: "Full Stack Ecosystem",
            projects_academic: "Projetos Acadêmicos",
            projects_personal: "Projetos Pessoais",
            exp_pro_title: "Exp. Profissional",
            exp_pers_title: "Vivência Pessoal",
            cv_title: "Currículos",
            contact_title: "Contato",
            
            view_all: "Ver Arquivo Completo",
            empty: "Nenhum item encontrado."
          },
          pages: {
            about: { title: "Biografia" },
            academic: { title: "Arquivo Acadêmico", subtitle: "Pesquisa, algoritmos e fundamentação teórica." },
            personal_proj: { title: "Laboratório Criativo", subtitle: "Experimentos e MVPs." },
            pro_exp: { title: "Carreira Corporativa", subtitle: "Trajetória de impacto e resultados." },
            pers_exp: { title: "Vivência Pessoal", subtitle: "Iniciativas além do código." },
            resumes: { title: "Documentação", subtitle: "Versões detalhadas do perfil." },
            contact: { title: "Canais de Conexão", subtitle: "Vamos conversar." },
            common: { present: "Atualmente", loading: "Carregando..." }
          }
        }
      },
      en: {
        translation: {
          nav: { home: "Home", about: "About", projects: "Projects", exp: "Experience", cv: "Resume", contact: "Contact" },
          hero: {
            prefix: "It's not about code, it's about...",
            phrases: ["High Performance Ecosystems.", "The Bridge between Logic and Emotion.", "The Future You Imagine.", "Systems that Perform Under Pressure."],
            description: "Discover how to <1>transform</1> complex logic into real impact."
          },
          sections: {
            // TÍTULOS RESTAURADOS PARA A HOME
            role: "Software Engineering",
            ecosystem: "Full Stack Ecosystem",
            projects_academic: "Academic Projects",
            projects_personal: "Personal Projects",
            exp_pro_title: "Pro Experience",
            exp_pers_title: "Personal Life",
            cv_title: "Resumes",
            contact_title: "Contact",

            view_all: "View Full Archive",
            empty: "No items found."
          },
          pages: {
            about: { title: "Biography" },
            academic: { title: "Academic Archive", subtitle: "Research and algorithms." },
            personal_proj: { title: "Creative Lab", subtitle: "Experiments and MVPs." },
            pro_exp: { title: "Corporate Career", subtitle: "Trajectory of impact." },
            pers_exp: { title: "Personal Life", subtitle: "Initiatives beyond code." },
            resumes: { title: "Documentation", subtitle: "Detailed profile versions." },
            contact: { title: "Connection Channels", subtitle: "Let's talk." },
            common: { present: "Current", loading: "Loading..." }
          }
        }
      }
    },
    lng: "pt",
    fallbackLng: "pt",
    interpolation: { escapeValue: false }
  });

export default i18n;