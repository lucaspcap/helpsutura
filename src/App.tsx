import { useCallback, useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
import type { ModuleTab } from './data/types';
import type { GlobalSearchResult } from './lib/search';
import { useClinicalStore } from './hooks/useClinicalStore';
import { useTheme } from './hooks/useTheme';
import { HeaderSearch } from './components/HeaderSearch';
import { BottomNav } from './components/BottomNav';
import { SuturesModule } from './components/SuturesModule';
import { ThreadsModule } from './components/ThreadsModule';
import { ProtocolsModule, type ActiveProtocolId } from './components/ProtocolsModule';
import { CalculatorsModule, type ActiveCalculatorId } from './components/CalculatorsModule';
import { DisclaimerFooter } from './components/DisclaimerFooter';
import { ReferencesModal } from './components/ReferencesModal';
import { VeteranoHomeScreen } from './components/VeteranoHomeScreen';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { isFavorite, toggleFavorite, getNote, saveNote, favoriteCount } = useClinicalStore();

  const [currentView, setCurrentView] = useState<'home' | 'help-sutura'>('home');
  const [activeTab, setActiveTab] = useState<ModuleTab>('suturas');
  const [selectedRegionId, setSelectedRegionId] = useState<string | null>(null);
  const [highlightedThreadId, setHighlightedThreadId] = useState<string | null>(null);
  const [activeProtocol, setActiveProtocol] = useState<ActiveProtocolId>('fechamento-ferimentos');
  const [activeCalculator, setActiveCalculator] = useState<ActiveCalculatorId>('anesthetic');
  const [referencesOpen, setReferencesOpen] = useState(false);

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

  // Navegação direta em 1 clique a partir da busca global instantânea
  const handleSelectSearchResult = useCallback((result: GlobalSearchResult) => {
    setActiveTab(result.targetTab);

    if (result.targetTab === 'suturas') {
      setSelectedRegionId(result.targetEntityId);
    } else if (result.targetTab === 'fios') {
      setHighlightedThreadId(result.targetEntityId);
    } else if (result.targetTab === 'condutas') {
      setActiveProtocol(result.targetEntityId as ActiveProtocolId);
    } else if (result.targetTab === 'calculadoras') {
      setActiveCalculator(result.targetEntityId as ActiveCalculatorId);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleClearHighlight = useCallback(() => {
    setHighlightedThreadId(null);
  }, []);

  const handleTabChange = (tab: ModuleTab) => {
    setActiveTab(tab);
    if (tab !== 'suturas') {
      setSelectedRegionId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenHelpSutura = useCallback((initialTab: ModuleTab = 'suturas') => {
    setActiveTab(initialTab);
    setSelectedRegionId(null);
    setCurrentView('help-sutura');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackHome = useCallback(() => {
    setSelectedRegionId(null);
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (currentView === 'home') {
    return (
      <>
        <VeteranoHomeScreen
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenHelpSutura={handleOpenHelpSutura}
          onOpenReferences={() => setReferencesOpen(true)}
          favoriteCount={favoriteCount}
        />
        <ReferencesModal open={referencesOpen} onClose={() => setReferencesOpen(false)} />
      </>
    );
  }

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      {/* Cabeçalho fixo + Busca Global Instantânea */}
      <HeaderSearch
        theme={theme}
        onToggleTheme={toggleTheme}
        onBackHome={handleBackHome}
        onOpenReferences={() => setReferencesOpen(true)}
        onSelectResult={handleSelectSearchResult}
        favoriteCount={favoriteCount}
      />

      {/* Banner discreto de instalação PWA quando disponível */}
      {installPrompt && !installDismissed && (
        <div className="mx-auto max-w-4xl px-3.5 pt-3 sm:px-5">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-xs text-cyan-900 dark:text-cyan-100">
            <div className="flex items-center gap-2">
              <Download className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
              <span>Instale o <strong>Veterano Med</strong> na tela inicial para acesso offline em 1 toque.</span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleInstallClick}
                className="rounded-lg bg-cyan-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-cyan-500 dark:bg-cyan-400 dark:text-slate-950"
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
      <main className="mx-auto max-w-4xl px-3.5 pt-4 sm:px-5">
        {activeTab === 'suturas' && (
          <SuturesModule
            selectedRegionId={selectedRegionId}
            onSelectRegion={setSelectedRegionId}
            isFavorite={isFavorite}
            toggleFavorite={toggleFavorite}
            getNote={getNote}
            saveNote={saveNote}
          />
        )}

        {activeTab === 'fios' && (
          <ThreadsModule
            highlightedThreadId={highlightedThreadId}
            onClearHighlight={handleClearHighlight}
            isFavorite={isFavorite}
            toggleFavorite={toggleFavorite}
            getNote={getNote}
            saveNote={saveNote}
          />
        )}

        {activeTab === 'condutas' && (
          <ProtocolsModule
            activeProtocol={activeProtocol}
            onChangeProtocol={setActiveProtocol}
            isFavorite={isFavorite}
            toggleFavorite={toggleFavorite}
            getNote={getNote}
            saveNote={saveNote}
          />
        )}

        {activeTab === 'calculadoras' && (
          <CalculatorsModule
            activeCalculator={activeCalculator}
            onChangeCalculator={setActiveCalculator}
          />
        )}

        {/* Rodapé clínico discreto em todas as telas */}
        <DisclaimerFooter />
      </main>

      {/* Bottom Navigation Bar Mobile-First */}
      <BottomNav activeTab={activeTab} onChangeTab={handleTabChange} />

      {/* Modal geral de Referências Médicas */}
      <ReferencesModal open={referencesOpen} onClose={() => setReferencesOpen(false)} />
    </div>
  );
}

export default App;
