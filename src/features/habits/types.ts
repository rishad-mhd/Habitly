export interface Habit {
  id: string;
  name: string;
  goal?: number; // Target times per day (default 1)
  reminder?: string; // HH:mm format
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
  isDeleted?: boolean;
}

export interface HabitCompletion {
  habitId: string;
  date: string; // YYYY-MM-DD format
  count: number;
}

export interface HabitStreak {
  currentStreak: number;
  bestStreak: number;
  lastCompletedDate?: string; // YYYY-MM-DD
}

export type HabitMap = Record<string, Habit>;
export type CompletionMap = Record<string, number>; // key: habitId:YYYY-MM-DD, value: count
export type StreakMap = Record<string, HabitStreak>;
