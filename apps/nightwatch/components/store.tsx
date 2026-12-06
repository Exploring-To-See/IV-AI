"use client";

/**
 * Viewer state: sign-in, follows, saved nights, alert channels.
 * Phase 1 keeps it in localStorage so the design is fully clickable. The backend replaces
 * the persistence with POST /me/follows etc. (BACKEND.md); the hook API stays the same.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { FollowKind } from "@/lib/types";

interface User { phone: string; name?: string }
interface Channels { whatsapp: boolean; push: boolean; email: boolean; digest: boolean }

interface Store {
  user: User | null;
  follows: Set<string>;
  saved: Set<string>;
  channels: Channels;
  homeCity: string | null;
  isFollowing: (kind: FollowKind, id: string) => boolean;
  /** Returns false when the viewer must sign in first. */
  toggleFollow: (kind: FollowKind, id: string, label: string) => boolean;
  toggleSave: (eventId: string) => void;
  signIn: (u: User) => void;
  signOut: () => void;
  setChannels: (c: Channels) => void;
  setHomeCity: (c: string) => void;
  /** Sign-in dialog control, opened by any follow attempt while signed out. */
  authOpen: boolean;
  authReason: string | null;
  openAuth: (reason?: string) => void;
  closeAuth: () => void;
  toast: { id: number; text: string } | null;
  notify: (text: string) => void;
}

const Ctx = createContext<Store | null>(null);
const KEY = "nightwatch:v1";

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [follows, setFollows] = useState<Set<string>>(new Set());
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [channels, setChannelsState] = useState<Channels>({ whatsapp: false, push: true, email: false, digest: true });
  const [homeCity, setHomeCityState] = useState<string | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authReason, setAuthReason] = useState<string | null>(null);
  const [pending, setPending] = useState<{ kind: FollowKind; id: string; label: string } | null>(null);
  const [toast, setToast] = useState<Store["toast"]>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const s = read();
    if (s) {
      setUser(s.user ?? null);
      setFollows(new Set(s.follows ?? []));
      setSaved(new Set(s.saved ?? []));
      if (s.channels) setChannelsState(s.channels);
      setHomeCityState(s.homeCity ?? null);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ user, follows: [...follows], saved: [...saved], channels, homeCity }));
    } catch {
      /* private mode: state just won't persist */
    }
  }, [loaded, user, follows, saved, channels, homeCity]);

  const notify = useCallback((text: string) => setToast({ id: Date.now(), text }), []);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const openAuth = useCallback((reason?: string) => { setAuthReason(reason ?? null); setAuthOpen(true); }, []);
  const closeAuth = useCallback(() => { setAuthOpen(false); setPending(null); }, []);

  const doFollow = useCallback((kind: FollowKind, id: string, label: string) => {
    const k = `${kind}:${id}`;
    setFollows((prev) => {
      const next = new Set(prev);
      if (next.has(k)) {
        next.delete(k);
        notify(`Unfollowed ${label}`);
      } else {
        next.add(k);
        notify(kind === "tour" ? `Alerts on for every ${label} stop` : `Following ${label}. We'll ping you when they post a night.`);
      }
      return next;
    });
  }, [notify]);

  const toggleFollow = useCallback((kind: FollowKind, id: string, label: string) => {
    if (!user) {
      setPending({ kind, id, label });
      openAuth(`Sign in to follow ${label}`);
      return false;
    }
    doFollow(kind, id, label);
    return true;
  }, [user, openAuth, doFollow]);

  const signIn = useCallback((u: User) => {
    setUser(u);
    setAuthOpen(false);
    if (pending) {
      doFollow(pending.kind, pending.id, pending.label);
      setPending(null);
    } else notify("You're in. Follow artists, venues and promoters to get alerts.");
  }, [pending, doFollow, notify]);

  const value = useMemo<Store>(() => ({
    user, follows, saved, channels, homeCity,
    isFollowing: (kind, id) => follows.has(`${kind}:${id}`),
    toggleFollow,
    toggleSave: (id) => setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); notify("Removed from saved"); } else { next.add(id); notify("Saved. We'll remind you on the day."); }
      return next;
    }),
    signIn,
    signOut: () => { setUser(null); notify("Signed out"); },
    setChannels: setChannelsState,
    setHomeCity: setHomeCityState,
    authOpen, authReason, openAuth, closeAuth,
    toast, notify,
  }), [user, follows, saved, channels, homeCity, toggleFollow, signIn, authOpen, authReason, openAuth, closeAuth, toast, notify]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore outside StoreProvider");
  return s;
}
