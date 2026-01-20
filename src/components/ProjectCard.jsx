import React from 'react';
import { Github, ExternalLink, Zap } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <div className="group relative bg-white/40 p-10 md:p-14 border border-ruby-brand/5 hover:border-ruby-brand/20 transition-all duration-700 rounded-sm">
      <div className="absolute top-0 right-0 p-8 text-ruby-brand/10 group-hover:text-ruby-brand/40 transition-colors">
        <Zap size={32} strokeWidth={1} />
      </div>
      
      <div className="relative z-10">
        <div className="mb-12 flex gap-6">
          {project.github_url && (
            <a href={project.github_url} target="_blank" rel="noreferrer" className="text-text-light hover:text-ruby-brand transition-colors">
              <Github size={20} strokeWidth={1.5} />
            </a>
          )}
          {project.live_url && (
            <a href={project.live_url} target="_blank" rel="noreferrer" className="text-text-light hover:text-ruby-brand transition-colors">
              <ExternalLink size={20} strokeWidth={1.5} />
            </a>
          )}
        </div>

        <h3 className="text-4xl font-black mb-6 tracking-tighter text-text-main uppercase group-hover:translate-x-2 transition-transform duration-500 italic">
          {project.title}
        </h3>
        
        <p className="text-text-light mb-12 text-lg font-light leading-relaxed max-w-sm">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-4 pt-8 border-t border-black/5">
          {project.stack?.split(',').map((tech, i) => (
            <span key={i} className="text-[10px] uppercase font-bold tracking-[0.2em] text-ruby-brand/60">
              {tech.trim()}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}