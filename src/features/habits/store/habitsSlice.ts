import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Habit, StreakMap, CompletionMap } from '../types';
import { format, subDays } from 'date-fns';

interface HabitsState {
  habits: Habit[];
  completions: CompletionMap;
  streaks: StreakMap;
}

const initialState: HabitsState = {
  habits: [],
  completions: {},
  streaks: {},
};

const habitsSlice = createSlice({
  name: 'habits',
  initialState,
  reducers: {
    addHabit: (state, action: PayloadAction<Habit>) => {
      state.habits.push(action.payload);
    },
    updateHabit: (state, action: PayloadAction<Habit>) => {
      const index = state.habits.findIndex(h => h.id === action.payload.id);
      if (index !== -1) {
        state.habits[index] = action.payload;
      }
    },
    deleteHabit: (state, action: PayloadAction<string>) => {
      state.habits = state.habits.filter(h => h.id !== action.payload);
      // Optional: cleanup completions/streaks
    },
    toggleCompletion: (
      state,
      action: PayloadAction<{ habitId: string; date: string }>,
    ) => {
      const { habitId, date } = action.payload;
      const key = `${habitId}:${date}`;

      if (state.completions[key]) {
        delete state.completions[key];
      } else {
        state.completions[key] = 1;
      }

      // Recalculate streak for this habit
      const today = format(new Date(), 'yyyy-MM-dd');
      const yesterday = format(subDays(new Date(), 1), 'yyyy-MM-dd');

      let currentStreak = 0;
      const completedToday = !!state.completions[`${habitId}:${today}`];
      const completedYesterday = !!state.completions[`${habitId}:${yesterday}`];

      if (completedToday || completedYesterday) {
        let tempDate = completedToday ? new Date() : subDays(new Date(), 1);
        while (true) {
          const dateStr = format(tempDate, 'yyyy-MM-dd');
          if (state.completions[`${habitId}:${dateStr}`]) {
            currentStreak++;
            tempDate = subDays(tempDate, 1);
          } else {
            break;
          }
        }
      }

      const existingStreak = state.streaks[habitId] || {
        currentStreak: 0,
        bestStreak: 0,
      };
      state.streaks[habitId] = {
        currentStreak,
        bestStreak: Math.max(existingStreak.bestStreak, currentStreak),
        lastCompletedDate: state.completions[`${habitId}:${today}`]
          ? today
          : existingStreak.lastCompletedDate,
      };
    },
  },
});

export const { addHabit, updateHabit, deleteHabit, toggleCompletion } =
  habitsSlice.actions;
export default habitsSlice.reducer;
