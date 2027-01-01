import type { PersistableItemType, StoredFavorite, StoredNote, UserClinicalStore } from '../data/types';
import { isBlank, parsePersonalNote, type PersonalNote } from './personalNotes';
import { makeStoreKey } from './storage';

/** Cópia das anotações, notas das fichas e favoritos para levar a outro endereço ou aparelho. Não inclui o registro da PCR. */
const APP_ID = 'veterano-med';
const ITEM_TYPES: PersistableItemType[] = ['suture', 'thread', 'protocol'];
const MERGE_MARK = '--- Nota trazida ---';

export interface BackupData {
  /** Notas das fichas e favoritos. */
  store: UserClinicalStore;
  /** Anotações do app Notas. */
  personalNotes: PersonalNote[];
}

export interface StoreImportSummary {
  notes: number;
  favorites: number;
  /** Notas que já existiam com outro texto: os dois foram mantidos. */
  joined: number;
}

export interface ImportSummary extends StoreImportSummary {
  personalNotes: number;
}

export function createBackup({ store, personalNotes }: BackupData): string {
  return JSON.stringify({
    app: APP_ID,
    version: 1,
    createdAt: new Date().toISOString(),
    favorites: Object.values(store.favorites),
    notes: Object.values(store.notes),
    personalNotes,
  });
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isItem = (value: unknown): value is Record<string, unknown> & { itemId: string; itemType: PersistableItemType } =>
  isRecord(value) &&
  typeof value.itemId === 'string' &&
  value.itemId !== '' &&
  ITEM_TYPES.includes(value.itemType as PersistableItemType);

const textOr = (value: unknown, fallback: string) => (typeof value === 'string' ? value : fallback);

/** Lê a cópia colada ou aberta de um arquivo. Devolve null se não for uma cópia completa do app. */
export function readBackup(text: string): BackupData | null {
  let data: unknown;
  try {
    data = JSON.parse(text.trim());
  } catch {
    return null;
  }
  if (!isRecord(data) || data.app !== APP_ID || data.version !== 1) return null;
  if (!Array.isArray(data.favorites) || !Array.isArray(data.notes)) return null;

  const now = new Date().toISOString();
  const favorites: Record<string, StoredFavorite> = {};
  const notes: Record<string, StoredNote> = {};
  for (const item of data.favorites as unknown[]) {
    if (!isItem(item)) return null;
    const { itemId, itemType } = item;
    favorites[makeStoreKey(itemType, itemId)] = { itemId, itemType, createdAt: textOr(item.createdAt, now) };
  }
  for (const item of data.notes as unknown[]) {
    if (!isItem(item) || typeof item.content !== 'string') return null;
    const { itemId, itemType, content } = item;
    if (content.trim()) {
      notes[makeStoreKey(itemType, itemId)] = { itemId, itemType, content, updatedAt: textOr(item.updatedAt, now) };
    }
  }
  // Cópias da versão 1.10.0 não têm este campo
  const personalNotes: PersonalNote[] = [];
  if (data.personalNotes !== undefined) {
    if (!Array.isArray(data.personalNotes)) return null;
    for (const item of data.personalNotes as unknown[]) {
      const note = parsePersonalNote(item);
      if (!note) return null;
      if (!isBlank(note)) personalNotes.push(note);
    }
  }
  return { store: { version: 1, favorites, notes }, personalNotes };
}

/** Junta sem apagar nada do que já está no aparelho. Repetir a mesma cópia não duplica. */
export function mergeBackup(
  current: UserClinicalStore,
  incoming: UserClinicalStore
): { store: UserClinicalStore; summary: StoreImportSummary } {
  const summary: StoreImportSummary = { notes: 0, favorites: 0, joined: 0 };
  const favorites = { ...current.favorites };
  const notes = { ...current.notes };

  for (const [key, favorite] of Object.entries(incoming.favorites)) {
    if (favorites[key]) continue;
    favorites[key] = favorite;
    summary.favorites++;
  }
  for (const [key, note] of Object.entries(incoming.notes)) {
    const existing = notes[key];
    if (!existing) {
      notes[key] = note;
      summary.notes++;
    } else if (!existing.content.includes(note.content.trim())) {
      notes[key] = {
        ...existing,
        content: `${existing.content}\n\n${MERGE_MARK}\n${note.content}`,
        updatedAt: new Date().toISOString(),
      };
      summary.joined++;
    }
  }
  return { store: { ...current, favorites, notes }, summary };
}
