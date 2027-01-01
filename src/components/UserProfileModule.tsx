import { useMemo, useState } from 'react';
import {
  Building2,
  Check,
  ChevronRight,
  Download,
  Edit3,
  LogOut,
  Mail,
  Moon,
  NotebookPen,
  ShieldCheck,
  Star,
  Stethoscope,
  Sun,
  User,
} from 'lucide-react';
import { ANATOMICAL_SUTURES } from '../data/sutures';
import { SURGICAL_THREADS } from '../data/threads';
import { EMERGENCY_PROTOCOLS } from '../data/emergency';
import type { ModuleTab, UserClinicalStore } from '../data/types';
import type { ThemeMode } from '../hooks/useTheme';
import {
  getInitials,
  type MedicalRole,
  type UserProfile,
} from '../hooks/useUserProfile';

interface UserProfileModuleProps {
  profile: UserProfile | null;
  onSaveProfile: (data: Omit<UserProfile, 'createdAt' | 'updatedAt'>) => void;
  onSignOut: () => void;
  store: UserClinicalStore;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenTab: (tab: ModuleTab) => void;
}

const ROLES: MedicalRole[] = [
  'Médico Plantonista (PS)',
  'Residente Cirurgia Geral',
  'Residente Clínica / Emergência',
  'Interno / Acadêmico',
  'Médico Especialista',
];

function resolveItemTitle(itemType: string, itemId: string): { title: string; tab: ModuleTab; badge: string } {
  if (itemType === 'suture') {
    const found = ANATOMICAL_SUTURES.find((s) => s.id === itemId);
    return { title: found?.region ?? itemId, tab: 'suturas', badge: 'Help Sutura' };
  }
  if (itemType === 'thread') {
    const found = SURGICAL_THREADS.find((t) => t.id === itemId);
    return { title: found?.name ?? itemId, tab: 'fios', badge: 'Fio Cirúrgico' };
  }
  const em = EMERGENCY_PROTOCOLS.find((e) => e.id === itemId);
  if (em) {
    return { title: em.title, tab: 'emergencia', badge: 'Emergência USP' };
  }
  const protoLabels: Record<string, string> = {
    'fechamento-ferimentos': 'Fechamento de Ferimentos',
    'abscessos-cutaneos': 'Abscessos Cutâneos',
    'mordeduras-animais': 'Mordeduras de Animais & Raiva',
  };
  return {
    title: protoLabels[itemId] ?? itemId,
    tab: 'condutas',
    badge: 'Conduta PS',
  };
}

export function UserProfileModule({
  profile,
  onSaveProfile,
  onSignOut,
  store,
  theme,
  onToggleTheme,
  onOpenTab,
}: UserProfileModuleProps) {
  const [editing, setEditing] = useState(!profile);
  const [name, setName] = useState(profile?.name ?? '');
  const [email, setEmail] = useState(profile?.email ?? '');
  const [role, setRole] = useState<MedicalRole>(profile?.role ?? 'Médico Plantonista (PS)');
  const [crm, setCrm] = useState(profile?.crm ?? '');
  const [hospital, setHospital] = useState(profile?.hospital ?? '');
  const [exported, setExported] = useState(false);

  const favoritesList = useMemo(() => Object.values(store.favorites), [store.favorites]);
  const notesList = useMemo(() => Object.values(store.notes), [store.notes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSaveProfile({
      name: name.trim(),
      email: email.trim(),
      role,
      crm: crm.trim(),
      hospital: hospital.trim(),
    });
    setEditing(false);
  };

  const handleExportBackup = () => {
    const payload = {
      app: 'Veterano Med',
      exportedAt: new Date().toISOString(),
      profile,
      clinicalStore: store,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `veterano-med-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExported(true);
    window.setTimeout(() => setExported(false), 2200);
  };

  return (
    <section aria-label="Área do Usuário" className="space-y-4">
      <div>
        <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
          Área do Médico
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Seu perfil, favoritos de plantão, notas pessoais e preferências do Veterano Med.
        </p>
      </div>

      {/* Card de Perfil ou Formulário de Cadastro/Edição */}
      {editing || !profile ? (
        <form
          onSubmit={handleSubmit}
          className="space-y-3.5 rounded-2xl border border-cyan-500/35 bg-white p-4 shadow-sm dark:bg-slate-900"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
              <User className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {profile ? 'Editar Perfil do Médico' : 'Crie seu Perfil no Veterano Med'}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Salvo localmente no seu aparelho (pronto para sincronização em nuvem).
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Nome completo *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Dr. Lucas Padilha"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Atuação / Especialidade
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as MedicalRole)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                CRM / UF (opcional)
              </label>
              <input
                type="text"
                value={crm}
                onChange={(e) => setCrm(e.target.value)}
                placeholder="Ex: CRM-SP 123456"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Hospital / Serviço (opcional)
              </label>
              <input
                type="text"
                value={hospital}
                onChange={(e) => setHospital(e.target.value)}
                placeholder="Ex: Pronto-Socorro Central"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                E-mail (para futura sincronização na nuvem)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seuemail@exemplo.com"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            {profile && (
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
              >
                Cancelar
              </button>
            )}
            <button
              type="submit"
              className="rounded-xl bg-cyan-600 px-4 py-2 text-xs font-extrabold text-white transition hover:bg-cyan-500 dark:bg-cyan-500 dark:text-slate-950"
            >
              Salvar Perfil
            </button>
          </div>
        </form>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-emerald-500 text-lg font-black text-slate-950 shadow-sm">
                {getInitials(profile.name)}
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {profile.name}
                </h3>
                <p className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                  <Stethoscope className="h-3.5 w-3.5" />
                  {profile.role}
                </p>
                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {profile.crm && <span>{profile.crm}</span>}
                  {profile.hospital && (
                    <span className="inline-flex items-center gap-1">
                      <Building2 className="h-3 w-3" />
                      {profile.hospital}
                    </span>
                  )}
                  {profile.email && (
                    <span className="inline-flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      {profile.email}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setEditing(true)}
                aria-label="Editar perfil"
                className="flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <Edit3 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onSignOut}
                aria-label="Sair do perfil"
                title="Sair / trocar perfil"
                className="flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 hover:text-red-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Estatísticas rápidas */}
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
            <div className="rounded-xl bg-slate-50 p-2.5 text-center dark:bg-slate-950/60">
              <span className="block text-lg font-black text-amber-500">{favoritesList.length}</span>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Favoritos</span>
            </div>
            <div className="rounded-xl bg-slate-50 p-2.5 text-center dark:bg-slate-950/60">
              <span className="block text-lg font-black text-cyan-600 dark:text-cyan-400">
                {notesList.length}
              </span>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Notas</span>
            </div>
            <div className="rounded-xl bg-slate-50 p-2.5 text-center dark:bg-slate-950/60">
              <span className="block text-lg font-black text-emerald-600 dark:text-emerald-400">
                100%
              </span>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Offline</span>
            </div>
          </div>
        </div>
      )}

      {/* Meus Favoritos */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
          <Star className="h-3.5 w-3.5 fill-current" />
          Meus Favoritos ({favoritesList.length})
        </h3>

        {favoritesList.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Você ainda não favoritou nenhum protocolo. Toque na estrela ★ dentro de qualquer sutura, fio ou conduta de emergência para fixar aqui.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {favoritesList.map((fav) => {
              const info = resolveItemTitle(fav.itemType, fav.itemId);
              return (
                <button
                  key={`${fav.itemType}:${fav.itemId}`}
                  type="button"
                  onClick={() => onOpenTab(info.tab)}
                  className="flex w-full items-center justify-between gap-2 py-2.5 text-left transition hover:text-cyan-600 dark:hover:text-cyan-400"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {info.title}
                    </p>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {info.badge}
                    </span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Minhas Notas de Plantão */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
          <NotebookPen className="h-3.5 w-3.5" />
          Minhas Notas de Plantão ({notesList.length})
        </h3>

        {notesList.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Nenhuma anotação pessoal ainda. Adicione protocolos do seu hospital dentro dos cards e eles aparecerão reunidos aqui.
          </p>
        ) : (
          <div className="space-y-2">
            {notesList.map((n) => {
              const info = resolveItemTitle(n.itemType, n.itemId);
              return (
                <div
                  key={`${n.itemType}:${n.itemId}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {info.title}
                    </span>
                    <span className="text-[10px] font-semibold text-cyan-600 dark:text-cyan-400">
                      {info.badge}
                    </span>
                  </div>
                  <p className="mt-1 whitespace-pre-wrap text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {n.content}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Preferências & Backup */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
          Preferências &amp; Backup Local
        </h3>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-700 transition hover:border-cyan-500/50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-cyan-600" />}
            {theme === 'dark' ? 'Mudar para Light Mode' : 'Mudar para Dark Mode'}
          </button>
          <button
            type="button"
            onClick={handleExportBackup}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-700 transition hover:border-cyan-500/50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
          >
            {exported ? <Check className="h-4 w-4 text-emerald-500" /> : <Download className="h-4 w-4 text-cyan-500" />}
            {exported ? 'Backup baixado!' : 'Exportar Backup (.json)'}
          </button>
        </div>
      </div>
    </section>
  );
}
