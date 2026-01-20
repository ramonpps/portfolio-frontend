import { 
  Terminal, 
  Database, 
  Layers, 
  Workflow, 
  Server, 
  Cpu, 
  Globe, 
  Code, 
  Layout 
} from 'lucide-react';

export const getIcon = (iconName) => {
  const map = {
    'Database': Database,
    'Layers': Layers,
    'Workflow': Workflow,
    'Terminal': Terminal,
    'Server': Server,
    'Cpu': Cpu,
    'Globe': Globe,
    'Code': Code,
    'Layout': Layout
  };
  
  // Retorna o ícone mapeado ou 'Terminal' como padrão de segurança
  return map[iconName] || Terminal;
};