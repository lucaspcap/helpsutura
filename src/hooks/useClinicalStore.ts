import { useCallback, useState } from 'react';
import type { PersistableItemType, UserClinicalStore } from '../data/types';
import { localClinicalStorage, makeStoreKey } from '../lib/storage';

export function useClinicalStore() {
  const [store, setStore] = useState<UserClinicalStore>(() => localClinicalStorage.load());

  const isFavorite = useCallback(
    (itemType: PersistableItemType, itemId: string): boolean => {
      return Boolean(store.favorites[makeStoreKey(itemType, itemId)]);
    },
    [store.favorites]
  );

  const toggleFavorite = useCallback((itemType: PersistableItemType, itemId: string) => {
    setStore((prev) => localClinicalStorage.toggleFavorite(prev, itemType, itemId));
  }, []);

  const getNote = useCallback(
    (itemType: PersistableItemType, itemId: string): string => {
      return store.notes[makeStoreKey(itemType, itemId)]?.content ?? '';
    },
    [store.notes]
  );

  const saveNote = useCallback(
    (itemType: PersistableItemType, itemId: string, content: string) => {
      setStore((prev) => localClinicalStorage.upsertNote(prev, itemType, itemId, content));
    },
    []
  );

  const favoriteCount = Object.keys(store.favorites).length;

  return {
    store,
    isFavorite,
    toggleFavorite,
    getNote,
    saveNote,
    favoriteCount,
  };
}
