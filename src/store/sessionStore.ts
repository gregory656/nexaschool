import { create } from 'zustand';

import { cleanSchoolUsername } from '@/src/lib/format';
import { secureStorage } from '@/src/lib/secureStorage';

export type PortalRole = 'guest' | 'student' | 'parent' | 'teacher';

export type School = {
  id: string;
  name?: string | null;
  motto?: string | null;
  logo_url?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  mobile_username?: string | null;
  principal_name?: string | null;
};

type SessionState = {
  school: School | null;
  role: PortalRole | null;
  setSchool: (school: School | null) => Promise<void>;
  hydrateSchool: () => Promise<void>;
  setRole: (role: PortalRole | null) => void;
};

export const useSessionStore = create<SessionState>((set) => ({
  school: null,
  role: null,
  async setSchool(school) {
    set({ school });
    if (school) {
      await secureStorage.setItem('selected-school', JSON.stringify(school));
      return;
    }
    await secureStorage.removeItem('selected-school');
  },
  async hydrateSchool() {
    const raw = await secureStorage.getItem('selected-school');
    if (!raw) return;
    try {
      const school = JSON.parse(raw) as School;
      set({ school: { ...school, mobile_username: cleanSchoolUsername(school.mobile_username ?? '') } });
    } catch {
      await secureStorage.removeItem('selected-school');
    }
  },
  setRole(role) {
    set({ role });
  },
}));
