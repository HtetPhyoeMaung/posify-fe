// Session simulation utility
// This will be replaced with actual API calls later

const SESSION_KEY = "posify_session";

export interface SessionData {
  businessName: string;
  ownerName: string;
  phoneNumber: string;
  businessType: string;
  registeredAt: string;
}

export const sessionService = {
  // Check if user has a session
  hasSession: (): boolean => {
    if (typeof window === "undefined") return false;
    const session = localStorage.getItem(SESSION_KEY);
    return !!session;
  },

  // Get session data
  getSession: (): SessionData | null => {
    if (typeof window === "undefined") return null;
    const session = localStorage.getItem(SESSION_KEY);
    if (!session) return null;
    try {
      return JSON.parse(session) as SessionData;
    } catch {
      return null;
    }
  },

  // Create session (simulate registration)
  createSession: (data: Omit<SessionData, "registeredAt">): void => {
    if (typeof window === "undefined") return;
    const sessionData: SessionData = {
      ...data,
      registeredAt: new Date().toISOString(),
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
  },

  // Clear session (logout)
  clearSession: (): void => {
    if (typeof window === "undefined") return;
    localStorage.removeItem(SESSION_KEY);
  },
};

