import { useCallback, useState } from 'react';

export type MedicalRole =
  | 'Interno / Acadêmico'
  | 'Médico Plantonista (PS)'
  | 'Residente Cirurgia Geral'
  | 'Residente Clínica / Emergência'
  | 'Médico Especialista';

export interface UserProfile {
  name: string;
  email: string;
  role: MedicalRole;
  crm: string;
  hospital: string;
  createdAt: string;
  updatedAt: string;
}

const PROFILE_STORAGE_KEY = 'veteranomed.user_profile.v1';

function loadProfile(): UserProfile | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'VM';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function useUserProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(() => loadProfile());

  const saveProfile = useCallback(
    (data: Omit<UserProfile, 'createdAt' | 'updatedAt'>) => {
      const now = new Date().toISOString();
      const next: UserProfile = {
        ...data,
        createdAt: profile?.createdAt ?? now,
        updatedAt: now,
      };
      setProfile(next);
      try {
        window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Silencioso em modo privado
      }
    },
    [profile?.createdAt]
  );

  const signOut = useCallback(() => {
    setProfile(null);
    try {
      window.localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch {
      // Silencioso
    }
  }, []);

  return {
    profile,
    isSignedIn: Boolean(profile),
    saveProfile,
    signOut,
  };
}
