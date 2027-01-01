import {
  Activity,
  Calculator,
  ClipboardPlus,
  FlaskConical,
  GitBranch,
  HeartPulse,
  Layers,
  NotebookPen,
  Pill,
  Scissors,
  Syringe,
} from 'lucide-react';
import type { ModuleTab } from './types';

export interface HomeAppTile {
  id: string;
  label: string;
  subtitle: string;
  gradient: string;
  icon: typeof Scissors;
  status: 'active' | 'soon';
  targetTab?: ModuleTab;
}

export const HELP_SUTURA_SECTIONS: { tab: ModuleTab; label: string; icon: typeof Scissors }[] = [
  { tab: 'suturas', label: 'Suturas', icon: Scissors },
  { tab: 'fios', label: 'Fios', icon: Layers },
  { tab: 'condutas', label: 'Condutas', icon: GitBranch },
  { tab: 'calculadoras', label: 'Calculadoras', icon: Calculator },
];

/** Disponíveis em ordem alfabética, depois os que ainda virão. Nenhum app tem destaque. */
export const HOME_APPS: HomeAppTile[] = [
  {
    id: 'doses',
    label: 'Doses',
    subtitle: 'Criança e bomba de infusão',
    gradient: 'from-emerald-500 to-teal-700',
    icon: Syringe,
    status: 'active',
    targetTab: 'doses',
  },
  {
    id: 'emergencia',
    label: 'Emergência',
    subtitle: 'Condutas da sala vermelha',
    gradient: 'from-red-500 to-rose-700',
    icon: Activity,
    status: 'active',
    targetTab: 'emergencia',
  },
  {
    id: 'exames',
    label: 'Exames & Lab',
    subtitle: 'Referências e alterações',
    gradient: 'from-amber-500 to-orange-600',
    icon: FlaskConical,
    status: 'active',
    targetTab: 'exames',
  },
  {
    id: 'help-sutura',
    label: 'Help Sutura',
    subtitle: 'Suturas, fios e condutas',
    gradient: 'from-cyan-400 via-cyan-500 to-emerald-500',
    icon: Scissors,
    status: 'active',
    targetTab: 'suturas',
  },
  {
    id: 'medicacoes',
    label: 'Medicações',
    subtitle: 'Lista do SUS e bulas',
    gradient: 'from-pink-500 to-rose-600',
    icon: Pill,
    status: 'active',
    targetTab: 'medicacoes',
  },
  {
    id: 'notas',
    label: 'Notas',
    subtitle: 'Suas anotações livres',
    gradient: 'from-sky-500 to-blue-700',
    icon: NotebookPen,
    status: 'active',
    targetTab: 'notas',
  },
  {
    id: 'pcr',
    label: 'PCR',
    subtitle: 'Condução com cronômetro',
    gradient: 'from-red-600 to-red-800',
    icon: HeartPulse,
    status: 'active',
    targetTab: 'pcr',
  },
  {
    id: 'prescricoes',
    label: 'Prescrições',
    subtitle: 'Modelos de PS',
    gradient: 'from-violet-500 to-indigo-600',
    icon: ClipboardPlus,
    status: 'soon',
  },
];

export const isHelpSuturaTab = (tab: ModuleTab) => HELP_SUTURA_SECTIONS.some((section) => section.tab === tab);
