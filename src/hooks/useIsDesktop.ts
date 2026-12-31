import { useSyncExternalStore } from 'react';

/** Mesmo limite do prefixo `lg:` do Tailwind (64rem na fonte padrão). */
const query = window.matchMedia('(min-width: 1024px)');

const subscribe = (onChange: () => void) => {
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};

export function useIsDesktop() {
  return useSyncExternalStore(subscribe, () => query.matches);
}
