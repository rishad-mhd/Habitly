import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../store';
import {
  addHabit as addHabitAction,
  updateHabit as updateHabitAction,
  deleteHabit as deleteHabitAction,
  toggleCompletion,
} from '../store/habitsSlice';
import { Habit } from '../types';
import { format } from 'date-fns';
import { notificationService } from '../../reminders/notificationService';

export const useHabits = () => {
  const dispatch = useDispatch();
  const habits = useSelector((state: RootState) => state.habits.habits);
  const completions = useSelector(
    (state: RootState) => state.habits.completions,
  );
  const streaks = useSelector((state: RootState) => state.habits.streaks);

  const addHabit = (name: string, goal?: number, reminder?: string) => {
    const newHabit: Habit = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      goal,
      reminder,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    dispatch(addHabitAction(newHabit));

    if (reminder) {
      notificationService.scheduleReminder(newHabit.id, name, reminder);
    }

    return newHabit;
  };

  const updateHabit = (updatedHabit: Habit) => {
    dispatch(
      updateHabitAction({
        ...updatedHabit,
        updatedAt: new Date().toISOString(),
      }),
    );

    if (updatedHabit.reminder) {
      notificationService.scheduleReminder(
        updatedHabit.id,
        updatedHabit.name,
        updatedHabit.reminder,
      );
    } else {
      notificationService.cancelReminder(updatedHabit.id);
    }
  };

  const deleteHabit = (id: string) => {
    dispatch(deleteHabitAction(id));
    notificationService.cancelReminder(id);
  };

  const toggleHabit = (habitId: string) => {
    const today = format(new Date(), 'yyyy-MM-dd');
    dispatch(toggleCompletion({ habitId, date: today }));
  };

  const isCompletedToday = (habitId: string) => {
    const today = format(new Date(), 'yyyy-MM-dd');
    return !!completions[`${habitId}:${today}`];
  };

  return {
    habits,
    completions,
    streaks,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabit,
    isCompletedToday,
  };
};
