import {
  Activity,
  Calculator,
  ClipboardPlus,
  FlaskConical,
  GitBranch,
  HeartPulse,
  Layers,
  Pill,
  Scissors,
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

export const HOME_APPS: HomeAppTile[] = [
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
    id: 'prescricoes',
    label: 'Prescrições',
    subtitle: 'Modelos de PS',
    gradient: 'from-violet-500 to-indigo-600',
    icon: ClipboardPlus,
    status: 'soon',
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
    id: 'emergencia',
    label: 'Emergência',
    subtitle: 'Condutas da sala vermelha',
    gradient: 'from-red-500 to-rose-700',
    icon: Activity,
    status: 'active',
    targetTab: 'emergencia',
  },
  {
    id: 'pcr',
    label: 'PCR / ACLS',
    subtitle: 'Condução interativa + timer',
    gradient: 'from-rose-500 via-red-600 to-red-800',
    icon: HeartPulse,
    status: 'active',
    targetTab: 'pcr',
  },
  {
    id: 'exames',
    label: 'Exames & Lab',
    subtitle: 'Gasometria · Lab',
    gradient: 'from-slate-500 to-slate-700',
    icon: FlaskConical,
    status: 'soon',
  },
];
