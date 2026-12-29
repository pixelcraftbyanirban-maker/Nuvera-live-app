"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { DEFAULT_SCHEDULE, ScheduleSlot } from "@/lib/nuvera-data";

export interface NuveraUser {
  name: string;
  email: string;
  dob: string;
  workplace: string;
  workMode: "Remote" | "Office" | "Hybrid";
  language: string;
  loggedIn: boolean;
}

export interface PrivacySettings {
  camera: boolean;
  notifications: boolean;
  calendar: boolean;
}

export interface PlusSubscription {
  active: boolean;
  plan: "Monthly" | "Yearly";
  priceLabel: string;
  paymentMethod: "UPI" | "Credit / Debit Card" | "Net Banking";
  startDate: string;
  nextRenewalDate: string;
  last4: string;
}

interface NuveraPersistedState {
  user: NuveraUser;
  microPausesTaken: number;
  mindfulMinutes: number;
  selectedMood: string;
  focusAreas: string[];
  activeDays: string[];
  quietStart: string;
  quietEnd: string;
  muteDuringMeetings: boolean;
  reminderFrequency: 60 | 90 | 120;
  remindersEnabled: boolean;
  reminderStart: string;
  reminderEnd: string;
  scheduleSlots: ScheduleSlot[];
  snoozedMinutes: number | null;
  completedIds: string[];
  privacy: PrivacySettings;
  plus: PlusSubscription;
}

const STORAGE_KEY = "nuvera_wellness_app_v1";

const DEFAULT_STATE: NuveraPersistedState = {
  user: {
    name: "Anirban Sarkar",
    email: "pixelcraftbyanirban@gmail.com",
    dob: "14/05/1996",
    workplace: "Dhruvolt & Product Studio",
    workMode: "Remote",
    language: "English",
    loggedIn: true,
  },
  microPausesTaken: 2,
  mindfulMinutes: 14,
  selectedMood: "Scattered mind",
  focusAreas: ["move-more", "neck-shoulder", "rest-eyes"],
  activeDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  quietStart: "06:00 PM",
  quietEnd: "09:00 AM",
  muteDuringMeetings: true,
  reminderFrequency: 90,
  remindersEnabled: true,
  reminderStart: "10:00 AM",
  reminderEnd: "06:00 PM",
  scheduleSlots: DEFAULT_SCHEDULE,
  snoozedMinutes: null,
  completedIds: [],
  privacy: {
    camera: false,
    notifications: true,
    calendar: false,
  },
  plus: {
    active: false,
    plan: "Yearly",
    priceLabel: "₹1,999 / year",
    paymentMethod: "UPI",
    startDate: "29 Dec 2026",
    nextRenewalDate: "29 Dec 2027",
    last4: "4219",
  },
};

interface NuveraContextValue extends NuveraPersistedState {
  isHydrated: boolean;
  setSelectedMood: (mood: string) => void;
  recordPauseCompleted: (activityId: string, minutes: number) => void;
  toggleFocusArea: (id: string) => void;
  setActiveDays: (days: string[]) => void;
  setQuietHours: (start: string, end: string) => void;
  setMuteDuringMeetings: (val: boolean) => void;
  setReminderFrequency: (mins: 60 | 90 | 120) => void;
  setRemindersEnabled: (val: boolean) => void;
  setReminderWindow: (start: string, end: string) => void;
  toggleScheduleSlot: (id: string) => void;
  updateScheduleSlotTime: (id: string, time: string, period: "AM" | "PM") => void;
  snoozeReminder: (mins: number) => void;
  updateUser: (patch: Partial<NuveraUser>) => void;
  updatePrivacy: (patch: Partial<PrivacySettings>) => void;
  activatePlus: (
    plan: "Monthly" | "Yearly",
    paymentMethod: PlusSubscription["paymentMethod"]
  ) => void;
  cancelPlus: () => void;
  signOut: () => void;
  resetAll: () => void;
}

const NuveraContext = createContext<NuveraContextValue | null>(null);

export function NuveraProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<NuveraPersistedState>(DEFAULT_STATE);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<NuveraPersistedState>;
          setState((prev) => ({
            ...prev,
            ...parsed,
            user: { ...prev.user, ...(parsed.user ?? {}) },
            privacy: { ...prev.privacy, ...(parsed.privacy ?? {}) },
            plus: { ...prev.plus, ...(parsed.plus ?? {}) },
          }));
        }
      } catch {
        // Ignore storage read error
      }
      setIsHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota error
    }
  }, [state, isHydrated]);

  const setSelectedMood = (selectedMood: string) =>
    setState((prev) => ({ ...prev, selectedMood }));

  const recordPauseCompleted = (activityId: string, minutes: number) =>
    setState((prev) => ({
      ...prev,
      microPausesTaken: prev.microPausesTaken + 1,
      mindfulMinutes: prev.mindfulMinutes + minutes,
      completedIds: prev.completedIds.includes(activityId)
        ? prev.completedIds
        : [...prev.completedIds, activityId],
    }));

  const toggleFocusArea = (id: string) =>
    setState((prev) => ({
      ...prev,
      focusAreas: prev.focusAreas.includes(id)
        ? prev.focusAreas.filter((f) => f !== id)
        : [...prev.focusAreas, id],
    }));

  const setActiveDays = (activeDays: string[]) =>
    setState((prev) => ({ ...prev, activeDays }));

  const setQuietHours = (quietStart: string, quietEnd: string) =>
    setState((prev) => ({ ...prev, quietStart, quietEnd }));

  const setMuteDuringMeetings = (muteDuringMeetings: boolean) =>
    setState((prev) => ({ ...prev, muteDuringMeetings }));

  const setReminderFrequency = (reminderFrequency: 60 | 90 | 120) =>
    setState((prev) => ({ ...prev, reminderFrequency }));

  const setRemindersEnabled = (remindersEnabled: boolean) =>
    setState((prev) => ({ ...prev, remindersEnabled }));

  const setReminderWindow = (reminderStart: string, reminderEnd: string) =>
    setState((prev) => ({ ...prev, reminderStart, reminderEnd }));

  const toggleScheduleSlot = (id: string) =>
    setState((prev) => ({
      ...prev,
      scheduleSlots: prev.scheduleSlots.map((s) =>
        s.id === id ? { ...s, enabled: !s.enabled } : s
      ),
    }));

  const updateScheduleSlotTime = (
    id: string,
    time: string,
    period: "AM" | "PM"
  ) =>
    setState((prev) => ({
      ...prev,
      scheduleSlots: prev.scheduleSlots.map((s) =>
        s.id === id ? { ...s, time, period } : s
      ),
    }));

  const snoozeReminder = (mins: number) =>
    setState((prev) => ({ ...prev, snoozedMinutes: mins }));

  const updateUser = (patch: Partial<NuveraUser>) =>
    setState((prev) => ({ ...prev, user: { ...prev.user, ...patch } }));

  const updatePrivacy = (patch: Partial<PrivacySettings>) =>
    setState((prev) => ({
      ...prev,
      privacy: { ...prev.privacy, ...patch },
    }));

  const activatePlus = (
    plan: "Monthly" | "Yearly",
    paymentMethod: PlusSubscription["paymentMethod"]
  ) => {
    const today = new Date();
    const next = new Date(today);
    if (plan === "Monthly") {
      next.setMonth(next.getMonth() + 1);
    } else {
      next.setFullYear(next.getFullYear() + 1);
    }
    const fmt = (d: Date) =>
      d.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

    setState((prev) => ({
      ...prev,
      plus: {
        active: true,
        plan,
        priceLabel: plan === "Monthly" ? "₹199 / month" : "₹1,999 / year",
        paymentMethod,
        startDate: fmt(today),
        nextRenewalDate: fmt(next),
        last4: "4219",
      },
    }));
  };

  const cancelPlus = () =>
    setState((prev) => ({
      ...prev,
      plus: { ...prev.plus, active: false },
    }));

  const signOut = () =>
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, loggedIn: false },
    }));

  const resetAll = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
  };

  return (
    <NuveraContext.Provider
      value={{
        ...state,
        isHydrated,
        setSelectedMood,
        recordPauseCompleted,
        toggleFocusArea,
        setActiveDays,
        setQuietHours,
        setMuteDuringMeetings,
        setReminderFrequency,
        setRemindersEnabled,
        setReminderWindow,
        toggleScheduleSlot,
        updateScheduleSlotTime,
        snoozeReminder,
        updateUser,
        updatePrivacy,
        activatePlus,
        cancelPlus,
        signOut,
        resetAll,
      }}
    >
      {children}
    </NuveraContext.Provider>
  );
}

export function useNuvera() {
  const ctx = useContext(NuveraContext);
  if (!ctx) throw new Error("useNuvera must be used inside NuveraProvider");
  return ctx;
}
