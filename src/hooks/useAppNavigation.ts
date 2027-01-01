import { useCallback, useEffect, useRef, useState } from 'react';
import type { ModuleTab } from '../data/types';

/**
 * Navegação ligada ao histórico do navegador: o botão/gesto "voltar" do celular
 * fecha a ficha aberta, depois volta ao início, em vez de sair do app.
 * Profundidade: início = 0, módulo = 1, ficha/fontes = +1.
 */
export interface AppNavState {
  view: 'home' | 'help-sutura';
  tab: ModuleTab;
  regionId: string | null;
  emergencyId: string | null;
  noteId: string | null;
  referencesOpen: boolean;
  updatesOpen: boolean;
  /** Lugar do erro a reportar; null = página fechada */
  reportPlace: string | null;
  depth: number;
}

const HISTORY_KEY = 'vmNav';

const HOME_STATE: AppNavState = {
  view: 'home',
  tab: 'suturas',
  regionId: null,
  emergencyId: null,
  noteId: null,
  referencesOpen: false,
  updatesOpen: false,
  reportPlace: null,
  depth: 0,
};

function readHistory(): AppNavState {
  const saved = (window.history.state as Record<string, unknown> | null)?.[HISTORY_KEY];
  return saved ? { ...HOME_STATE, ...(saved as Partial<AppNavState>) } : HOME_STATE;
}

export function useAppNavigation() {
  const [nav, setNav] = useState<AppNavState>(readHistory);
  const navRef = useRef(nav);
  const goingBack = useRef(false);

  const apply = useCallback((next: AppNavState) => {
    navRef.current = next;
    setNav(next);
  }, []);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.history.replaceState({ [HISTORY_KEY]: navRef.current }, '');
    const onPopState = () => {
      goingBack.current = false;
      apply(readHistory());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [apply]);

  const write = useCallback(
    (mode: 'push' | 'replace', changes: Partial<AppNavState>) => {
      const current = navRef.current;
      const next = { ...current, ...changes, depth: current.depth + (mode === 'push' ? 1 : 0) };
      const state = { [HISTORY_KEY]: next };
      if (mode === 'push') window.history.pushState(state, '');
      else window.history.replaceState(state, '');
      apply(next);
    },
    [apply]
  );

  // Evita voltar duas telas em toques repetidos antes do popstate
  const goBack = useCallback((steps: number) => {
    if (goingBack.current || steps <= 0) return;
    goingBack.current = true;
    window.history.go(-steps);
  }, []);

  const hasOverlay = () => {
    const { referencesOpen, updatesOpen, reportPlace, regionId, emergencyId, noteId } = navRef.current;
    return referencesOpen || updatesOpen || reportPlace !== null || regionId !== null || emergencyId !== null || noteId !== null;
  };

  const openModule = useCallback(
    (tab: ModuleTab) => write('push', { view: 'help-sutura', tab, regionId: null, emergencyId: null, noteId: null }),
    [write]
  );
  const changeTab = useCallback(
    (tab: ModuleTab) => write('replace', { tab, regionId: null, emergencyId: null, noteId: null }),
    [write]
  );
  const openRegion = useCallback(
    (regionId: string) => write(hasOverlay() ? 'replace' : 'push', { tab: 'suturas', regionId }),
    [write]
  );
  const openEmergency = useCallback(
    (emergencyId: string) =>
      write(hasOverlay() ? 'replace' : 'push', { tab: 'emergencia', emergencyId }),
    [write]
  );
  const openNote = useCallback(
    (noteId: string) => write(hasOverlay() ? 'replace' : 'push', { tab: 'notas', noteId }),
    [write]
  );
  const openReferences = useCallback(
    () => write(hasOverlay() ? 'replace' : 'push', { referencesOpen: true }),
    [write]
  );
  const openUpdates = useCallback(
    () => write(hasOverlay() ? 'replace' : 'push', { updatesOpen: true }),
    [write]
  );
  // Sempre por cima: ao voltar, a ficha de onde veio continua aberta
  const openReport = useCallback((reportPlace: string) => write('push', { reportPlace }), [write]);
  const closeOverlay = useCallback(() => {
    if (hasOverlay()) goBack(1);
  }, [goBack]);
  const goHome = useCallback(() => goBack(navRef.current.depth), [goBack]);

  return {
    nav,
    openModule,
    changeTab,
    openRegion,
    openEmergency,
    openNote,
    openReferences,
    openUpdates,
    openReport,
    closeOverlay,
    goHome,
  };
}
