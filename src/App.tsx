import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
import type { BackupData, ImportSummary } from './lib/backup';
import type { GlobalSearchResult } from './lib/search';
import { useClinicalStore } from './hooks/useClinicalStore';
import { useTheme } from './hooks/useTheme';
import { useAppNavigation } from './hooks/useAppNavigation';
import { usePersonalNotes } from './hooks/usePersonalNotes';
import { usePcrSession } from './hooks/usePcrSession';
import { useIsDesktop } from './hooks/useIsDesktop';
import { DesktopHome } from './components/DesktopHome';
import { DesktopSidebar } from './components/DesktopSidebar';
import { HeaderSearch } from './components/HeaderSearch';
import { BottomNav } from './components/BottomNav';
import { SuturesModule } from './components/SuturesModule';
import { ThreadsModule } from './components/ThreadsModule';
import { ProtocolsModule, type ActiveProtocolId } from './components/ProtocolsModule';
import { CalculatorsModule, type ActiveCalculatorId } from './components/CalculatorsModule';
import { MedicationsModule } from './components/MedicationsModule';
import { EmergencyModule } from './components/EmergencyModule';
import { DosesModule } from './components/DosesModule';
import { ExamsModule } from './components/ExamsModule';
import { PcrModule } from './components/PcrModule';
import { NotesModule } from './components/NotesModule';
import { PcrReturnBar } from './components/PcrReturnBar';
import { DisclaimerFooter } from './components/DisclaimerFooter';
import { ReportContext, ReportErrorPage } from './components/ReportError';
import { ReferencesModal } from './components/ReferencesModal';
import { UpdatesPage } from './components/UpdatesPage';
import { VeteranoHomeScreen } from './components/VeteranoHomeScreen';
import { HELP_SUTURA_SECTIONS, HOME_APPS, isHelpSuturaTab } from './data/homeApps';
import type { ModuleTab } from './data/types';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function App() {
  const isDesktop = useIsDesktop();
  const { theme, toggleTheme } = useTheme();
  const { store, isFavorite, toggleFavorite, getNote, saveNote, importStore, favoriteCount } = useClinicalStore();
  const pcr = usePcrSession();
  const personalNotes = usePersonalNotes();

  const {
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
  } = useAppNavigation();
  const [highlightedThreadId, setHighlightedThreadId] = useState<string | null>(null);
  const [selectedMedication, setSelectedMedication] = useState<string | null>(null);
  const [selectedExam, setSelectedExam] = useState<{ id: string } | null>(null);
  // n muda a cada busca, para abrir a calculadora já na droga escolhida
  const [selectedDose, setSelectedDose] = useState({ id: '', n: 0 });
  const [activeProtocol, setActiveProtocol] = useState<ActiveProtocolId>('fechamento-ferimentos');
  const [activeCalculator, setActiveCalculator] = useState<ActiveCalculatorId>('anesthetic');

  // Trocar de tela ou de aba começa pelo topo. Layout effect: roda antes da rolagem até o fio buscado
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [nav.view, nav.tab]);

  // Prompt de instalação PWA na tela inicial
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installDismissed, setInstallDismissed] = useState(false);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstall);
  }, []);

  const handleInstallClick = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  const isHome = nav.view === 'home';

  const backup: BackupData = { store, personalNotes: personalNotes.notes };
  const importBackup = (incoming: BackupData): ImportSummary | null => {
    const summary = importStore(incoming.store);
    const added = summary && personalNotes.importNotes(incoming.personalNotes);
    return summary && added !== null ? { ...summary, personalNotes: added } : null;
  };

  // Do início, abre uma nova tela no histórico; dentro do app, só troca de aba
  const showTab = useCallback(
    (tab: ModuleTab) => (isHome ? openModule(tab) : changeTab(tab)),
    [isHome, openModule, changeTab]
  );
  const openTab = (tab: ModuleTab) => {
    setSelectedMedication(null);
    setSelectedExam(null);
    setSelectedDose({ id: '', n: 0 });
    showTab(tab);
  };

  // Navegação direta em 1 clique a partir da busca global instantânea
  const handleSelectSearchResult = useCallback((result: GlobalSearchResult) => {
    if (result.targetTab === 'suturas') {
      if (isHome) openModule('suturas');
      openRegion(result.targetEntityId);
      return;
    }
    if (result.targetTab === 'emergencia') {
      if (isHome) openModule('emergencia');
      openEmergency(result.targetEntityId);
      return;
    }

    showTab(result.targetTab);
    if (result.targetTab === 'fios') {
      setHighlightedThreadId(result.targetEntityId);
    } else if (result.targetTab === 'condutas') {
      setActiveProtocol(result.targetEntityId as ActiveProtocolId);
    } else if (result.targetTab === 'calculadoras') {
      setActiveCalculator(result.targetEntityId as ActiveCalculatorId);
    } else if (result.targetTab === 'doses') {
      setSelectedDose((current) => ({ id: result.targetEntityId, n: current.n + 1 }));
    } else if (result.targetTab === 'medicacoes') {
      setSelectedMedication(result.targetEntityId);
    } else if (result.targetTab === 'exames') {
      setSelectedExam({ id: result.targetEntityId });
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [isHome, openModule, showTab, openRegion, openEmergency]);

  const handleClearHighlight = useCallback(() => {
    setHighlightedThreadId(null);
  }, []);

  const reportPage = nav.reportPlace !== null && <ReportErrorPage place={nav.reportPlace} onClose={closeOverlay} />;
  const screenName = isHome
    ? ''
    : (HELP_SUTURA_SECTIONS.find((section) => section.tab === nav.tab) ??
        HOME_APPS.find((app) => app.targetTab === nav.tab))?.label ?? '';

  if (isHome && !isDesktop) {
    return (
      <ReportContext.Provider value={openReport}>
        <VeteranoHomeScreen
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenTab={openTab}
          onOpenReferences={openReferences}
          onOpenUpdates={openUpdates}
          favoriteCount={favoriteCount}
        />
        <PcrReturnBar events={pcr.session.events} onOpen={() => openTab('pcr')} />
        <ReferencesModal open={nav.referencesOpen} onClose={closeOverlay} />
        <UpdatesPage open={nav.updatesOpen} onClose={closeOverlay} backup={backup} onImport={importBackup} />
        {reportPage}
      </ReportContext.Provider>
    );
  }

  return (
    <ReportContext.Provider value={openReport}>
    <div className="min-h-dvh bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100 lg:pl-64">
      {isDesktop && (
        <DesktopSidebar
          activeTab={isHome ? null : nav.tab}
          onHome={goHome}
          onOpenTab={openTab}
          onOpenReferences={openReferences}
          onOpenUpdates={openUpdates}
        />
      )}

      {/* Cabeçalho fixo + Busca Global Instantânea */}
      <HeaderSearch
        theme={theme}
        onToggleTheme={toggleTheme}
        section={
          isHome
            ? 'inicio'
            : nav.tab === 'medicacoes' || nav.tab === 'emergencia' || nav.tab === 'exames' || nav.tab === 'pcr' || nav.tab === 'notas' || nav.tab === 'doses'
              ? nav.tab
              : 'help-sutura'
        }
        onBackHome={goHome}
        onOpenReferences={openReferences}
        onSelectResult={handleSelectSearchResult}
        favoriteCount={favoriteCount}
      />

      {/* Banner discreto de instalação PWA quando disponível */}
      {installPrompt && !installDismissed && (
        <div className="mx-auto max-w-4xl px-3.5 pt-3 sm:px-5 lg:max-w-6xl lg:px-8">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-xs text-cyan-900 dark:text-cyan-100">
            <div className="flex items-center gap-2">
              <Download className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
              <span>Instale o <strong>Veterano Med</strong> na tela inicial para acesso offline em 1 toque.</span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleInstallClick}
                className="rounded-lg bg-cyan-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-cyan-500 dark:bg-cyan-400 dark:text-slate-950"
              >
                Instalar
              </button>
              <button
                type="button"
                onClick={() => setInstallDismissed(true)}
                aria-label="Dispensar aviso de instalação"
                className="rounded-lg p-1 text-cyan-700 hover:bg-cyan-500/20 dark:text-cyan-300"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Conteúdo principal */}
      <main className="mx-auto max-w-4xl px-3.5 pt-4 sm:px-5 lg:max-w-6xl lg:px-8 lg:pt-6">
        {isHome && (
          <DesktopHome
            onOpenTab={openTab}
            onOpenUpdates={openUpdates}
            onOpenProtocol={(id) => {
              setActiveProtocol(id);
              openTab('condutas');
            }}
            onOpenEmergency={(id) => {
              openTab('emergencia');
              openEmergency(id);
            }}
            onOpenCalculator={(id) => {
              setActiveCalculator(id);
              openTab('calculadoras');
            }}
          />
        )}

        {!isHome && nav.tab === 'suturas' && (
          <SuturesModule
            selectedRegionId={nav.regionId}
            onSelectRegion={openRegion}
            onCloseRegion={closeOverlay}
            isFavorite={isFavorite}
            toggleFavorite={toggleFavorite}
            getNote={getNote}
            saveNote={saveNote}
          />
        )}

        {!isHome && nav.tab === 'fios' && (
          <ThreadsModule
            highlightedThreadId={highlightedThreadId}
            onClearHighlight={handleClearHighlight}
            isFavorite={isFavorite}
            toggleFavorite={toggleFavorite}
            getNote={getNote}
            saveNote={saveNote}
          />
        )}

        {!isHome && nav.tab === 'condutas' && (
          <ProtocolsModule
            activeProtocol={activeProtocol}
            onChangeProtocol={setActiveProtocol}
            isFavorite={isFavorite}
            toggleFavorite={toggleFavorite}
            getNote={getNote}
            saveNote={saveNote}
          />
        )}

        {!isHome && nav.tab === 'calculadoras' && (
          <CalculatorsModule
            activeCalculator={activeCalculator}
            onChangeCalculator={setActiveCalculator}
          />
        )}

        {!isHome && nav.tab === 'doses' && <DosesModule key={selectedDose.n} initial={selectedDose.id} />}

        {!isHome && nav.tab === 'medicacoes' && <MedicationsModule selectedName={selectedMedication} />}

        {!isHome && nav.tab === 'exames' && <ExamsModule selected={selectedExam} />}

        {!isHome && nav.tab === 'pcr' && <PcrModule {...pcr} />}

        {!isHome && nav.tab === 'notas' && (
          <NotesModule {...personalNotes} selectedId={nav.noteId} onSelect={openNote} onClose={closeOverlay} />
        )}

        {!isHome && nav.tab === 'emergencia' && (
          <EmergencyModule
            selectedId={nav.emergencyId}
            onSelect={openEmergency}
            onClose={closeOverlay}
            isFavorite={isFavorite}
            toggleFavorite={toggleFavorite}
            getNote={getNote}
            saveNote={saveNote}
          />
        )}

        {/* Rodapé clínico discreto em todas as telas */}
        <DisclaimerFooter onOpenUpdates={openUpdates} place={screenName} />
      </main>

      {/* Barra inferior: seções do Help Sutura, só dentro dele */}
      {!isDesktop && isHelpSuturaTab(nav.tab) && <BottomNav activeTab={nav.tab} onChangeTab={changeTab} />}

      {(isHome || nav.tab !== 'pcr') && (
        <PcrReturnBar events={pcr.session.events} onOpen={() => openTab('pcr')} />
      )}

      {/* Modal geral de Referências Médicas */}
      <ReferencesModal open={nav.referencesOpen} onClose={closeOverlay} />

      {/* Página de atualizações */}
      <UpdatesPage open={nav.updatesOpen} onClose={closeOverlay} backup={backup} onImport={importBackup} />

      {reportPage}
    </div>
    </ReportContext.Provider>
  );
}

export default App;
