import {  useMemo } from 'react';
import { type Habit } from '../models/Habit';

export const useHabitStats = (habits: Habit[]) => {
  const stats = useMemo(() => {
    const totalHabits = habits.length;
    const completedHabits = habits.filter(habit => habit.completed).length;
    const progress = totalHabits === 0 ? 0 : Math.round((completedHabits / totalHabits) * 100);
    return {
      totalHabits,
      completedHabits,
      progress,
    };
  }, [habits]);

  return stats;
}