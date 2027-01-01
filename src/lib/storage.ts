import type {
  PersistableItemType,
  StoredFavorite,
  StoredNote,
  UserClinicalStore,
} from '../data/types';

const STORAGE_KEY = 'surgipocket.clinical_store.v1';
const CURRENT_VERSION = 1;

const EMPTY_STORE: UserClinicalStore = {
  version: CURRENT_VERSION,
  favorites: {},
  notes: {},
};

export function makeStoreKey(itemType: PersistableItemType, itemId: string): string {
  return `${itemType}:${itemId}`;
}

/**
 * Contrato de persistência desacoplado do localStorage.
 * Para migrar para Supabase futuramente, basta substituir esta implementação
 * por um adaptador que sincronize `user_favorites` e `user_notes`.
 */
export interface ClinicalStorageAdapter {
  load(): UserClinicalStore;
  /** false se o aparelho não deixou salvar (modo privado, sem espaço). */
  save(store: UserClinicalStore): boolean;
  toggleFavorite(
    store: UserClinicalStore,
    itemType: PersistableItemType,
    itemId: string
  ): UserClinicalStore;
  upsertNote(
    store: UserClinicalStore,
    itemType: PersistableItemType,
    itemId: string,
    content: string
  ): UserClinicalStore;
}

export const localClinicalStorage: ClinicalStorageAdapter = {
  load(): UserClinicalStore {
    if (typeof window === 'undefined') return EMPTY_STORE;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return EMPTY_STORE;
      const parsed = JSON.parse(raw) as Partial<UserClinicalStore>;
      return {
        version: parsed.version ?? CURRENT_VERSION,
        favorites: parsed.favorites ?? {},
        notes: parsed.notes ?? {},
      };
    } catch {
      return EMPTY_STORE;
    }
  },

  save(store: UserClinicalStore): boolean {
    if (typeof window === 'undefined') return false;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      return true;
    } catch {
      return false;
    }
  },

  toggleFavorite(store, itemType, itemId): UserClinicalStore {
    const key = makeStoreKey(itemType, itemId);
    const nextFavorites: Record<string, StoredFavorite> = { ...store.favorites };
    if (nextFavorites[key]) {
      delete nextFavorites[key];
    } else {
      nextFavorites[key] = {
        itemId,
        itemType,
        createdAt: new Date().toISOString(),
      };
    }
    const updated: UserClinicalStore = { ...store, favorites: nextFavorites };
    this.save(updated);
    return updated;
  },

  upsertNote(store, itemType, itemId, content): UserClinicalStore {
    const key = makeStoreKey(itemType, itemId);
    const trimmed = content.trim();
    const nextNotes: Record<string, StoredNote> = { ...store.notes };

    if (!trimmed) {
      delete nextNotes[key];
    } else {
      nextNotes[key] = {
        itemId,
        itemType,
        content,
        updatedAt: new Date().toISOString(),
      };
    }

    const updated: UserClinicalStore = { ...store, notes: nextNotes };
    this.save(updated);
    return updated;
  },
};
