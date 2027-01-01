import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Calculator,
  ChevronLeft,
  FlaskConical,
  GitBranch,
  Moon,
  NotebookPen,
  Pill,
  Scissors,
  Siren,
  Search,
  Sparkles,
  Sun,
  WifiOff,
  X,
} from 'lucide-react';
import { runGlobalSearch, type GlobalSearchResult } from '../lib/search';
import type { ThemeMode } from '../hooks/useTheme';
import { BrandLogo } from './BrandLogo';

interface HeaderSearchProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  section: 'inicio' | 'help-sutura' | 'medicacoes' | 'emergencia' | 'exames' | 'pcr' | 'notas' | 'doses';
  onBackHome: () => void;
  onOpenReferences: () => void;
  onSelectResult: (result: GlobalSearchResult) => void;
  favoriteCount: number;
}

const SHORTCUT_LABEL = /Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘K' : 'Ctrl K';
const QUICK_HINTS = ['sepse', 'noradrenalina', 'dipirona', 'mão', 'lido', 'tétano'];

export function HeaderSearch({
  theme,
  onToggleTheme,
  section,
  onBackHome,
  onOpenReferences,
  onSelectResult,
  favoriteCount,
}: HeaderSearchProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsFocused(false);
        inputRef.current?.blur();
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
        setIsFocused(true);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const results = useMemo(() => runGlobalSearch(query), [query]);
  const showDropdown = isFocused && query.trim().length > 0;

  const getCategoryIcon = (category: GlobalSearchResult['category']) => {
    switch (category) {
      case 'Sutura':
        return <Scissors className="h-4 w-4 text-cyan-500 dark:text-cyan-400" />;
      case 'Fio':
        return <Sparkles className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />;
      case 'Conduta':
        return <GitBranch className="h-4 w-4 text-amber-500 dark:text-amber-400" />;
      case 'Emergência':
        return <Siren className="h-4 w-4 text-red-500 dark:text-red-400" />;
      case 'Notas':
        return <NotebookPen className="h-3.5 w-3.5 text-sky-500" />;
      case 'Exame':
        return <FlaskConical className="h-4 w-4 text-orange-500 dark:text-orange-400" />;
      case 'Calculadora':
        return <Calculator className="h-4 w-4 text-sky-500 dark:text-sky-400" />;
      case 'Medicação':
        return <Pill className="h-4 w-4 text-pink-500 dark:text-pink-400" />;
    }
  };

  const handleChoose = (result: GlobalSearchResult) => {
    onSelectResult(result);
    setQuery('');
    setIsFocused(false);
    inputRef.current?.blur();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-950/95 pt-safe">
      <div className="mx-auto max-w-4xl px-4 py-3 sm:px-6 lg:flex lg:max-w-6xl lg:flex-row-reverse lg:items-center lg:gap-4 lg:px-8">
        {/* Linha superior: marca + botão Fontes + status + tema */}
        <div className="mb-2.5 flex items-center justify-between gap-2 lg:mb-0">
          <div className="flex items-center gap-2 lg:sr-only">
            <button
              type="button"
              onClick={onBackHome}
              title="Voltar para a tela inicial do Veterano Med"
              className="flex h-8.5 items-center gap-0.5 lg:hidden rounded-xl border border-slate-200 bg-slate-100 pl-1.5 pr-2.5 text-xs font-bold text-slate-700 transition hover:border-cyan-500/50 hover:text-cyan-600 active:scale-95 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-cyan-400"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Início</span>
            </button>
            <BrandLogo className="hidden min-[375px]:block h-8.5 w-8.5 shrink-0 shadow-sm shadow-cyan-500/20" />
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <h1 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-base dark:text-white">
                  {section === 'inicio' ? (
                    'Início'
                  ) : section === 'medicacoes' ? (
                    'Medicações'
                  ) : section === 'emergencia' ? (
                    'Emergência'
                  ) : section === 'exames' ? (
                    'Exames & Lab'
                  ) : section === 'pcr' ? (
                    'PCR'
                  ) : section === 'doses' ? (
                    'Doses'
                  ) : section === 'notas' ? (
                    'Notas'
                  ) : (
                    <>
                      Help <span className="text-cyan-600 dark:text-cyan-400">Sutura</span>
                    </>
                  )}
                </h1>
              </div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Veterano Med
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {isOffline && (
              <span
                title="Operando 100% offline"
                className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
              >
                <WifiOff className="h-3 w-3" />
                <span className="hidden min-[430px]:inline">Offline</span>
              </span>
            )}

            {favoriteCount > 0 && (
              <span
                title="Cards favoritados"
                className="inline-flex items-center gap-1 rounded-lg border border-amber-500/30 bg-amber-500/10 px-2 py-1 text-xs font-bold text-amber-700 dark:text-amber-300"
              >
                ★ {favoriteCount}
              </span>
            )}

            <button
              type="button"
              onClick={onOpenReferences}
              title="Ver todas as referências médicas"
              aria-label="Fontes: ver todas as referências médicas"
              className="inline-flex h-8.5 items-center gap-1.5 lg:hidden rounded-xl border border-slate-200 bg-slate-100 px-2.5 text-xs font-semibold text-slate-700 transition hover:border-cyan-500/50 hover:text-cyan-600 active:scale-95 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-cyan-400"
            >
              <BookOpen className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
              <span className="hidden min-[430px]:inline">Fontes</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
              title={theme === 'dark' ? 'Mudar para Light Mode' : 'Mudar para Dark Mode'}
              className="flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-700 transition hover:border-cyan-500/50 hover:text-cyan-600 active:scale-95 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-400"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Barra de busca global instantânea */}
        <div ref={containerRef} className="relative lg:flex-1">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400 dark:text-slate-500" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onFocus={() => setIsFocused(true)}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar em todo o app"
              aria-label="Busca global instantânea"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-10 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:bg-slate-900"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                aria-label="Limpar busca"
                className="absolute right-2.5 rounded-lg p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute right-3 hidden rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-slate-500 sm:inline-block dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                {SHORTCUT_LABEL}
              </kbd>
            )}
          </div>

          {/* Sugestões rápidas quando focado e vazio */}
          {isFocused && query.trim().length === 0 && (
            <div className="absolute left-0 right-0 top-full z-50 mt-1.5 rounded-xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-800 dark:bg-slate-900">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Toque para buscar rápido
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_HINTS.map((hint) => (
                  <button
                    key={hint}
                    type="button"
                    onClick={() => setQuery(hint)}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-cyan-500/60 hover:bg-cyan-500/10 hover:text-cyan-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
                  >
                    {hint}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Dropdown de resultados em tempo real */}
          {showDropdown && (
            <div className="absolute left-0 right-0 top-full z-50 mt-1.5 max-h-[65vh] overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-2xl dark:border-slate-700/90 dark:bg-slate-900">
              {results.length === 0 ? (
                <div className="px-3 py-5 text-center text-sm text-slate-500 dark:text-slate-400">
                  Nenhum resultado para{' '}
                  <span className="font-semibold text-slate-700 dark:text-slate-200">"{query}"</span>.
                  <p className="mt-1 text-xs">
                    Tente termos como "sepse", "noradrenalina", "dipirona", "face", "lido" ou "tétano".
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {results.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleChoose(item)}
                        className="flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2.5 text-left transition hover:bg-slate-100 active:bg-slate-200/70 dark:hover:bg-slate-800/80"
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
                          {getCategoryIcon(item.category)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                              {item.title}
                            </span>
                            <span className="shrink-0 rounded-md bg-slate-100 px-1.5 py-0.5 text-xs font-bold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                              {item.category}
                            </span>
                          </div>
                          <p className="mt-0.5 line-clamp-1 text-xs text-slate-600 dark:text-slate-400">
                            {item.subtitle}
                          </p>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
