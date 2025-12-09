import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { type RootState } from "../store";
import { GenericList } from "./GenericList";
import { HabitCard } from "./HabitCard";
import { toggleHabit, removeHabit } from "../features/habits/habitSlice";
import { type Habit } from "../models/Habit";
import "./HabitList.css";

export const HabitList: React.FC = () => {
  const dispatch = useDispatch();

  // CORRECCIÓN: En lugar de (state: any), usamos (state: RootState)
  // Ahora TypeScript sabe que "state.habits" existe y es un array de Habit
  const habits = useSelector((state: RootState) => state.habits);

  if (!habits || habits.length === 0) {
    return (
      <div className="empty-message">
        No hay hábitos registrados. ¡Agrega uno arriba!
      </div>
    );
  }

  return (
    <div className="habit-list-container">
      <GenericList
        items={habits}
        renderItem={(habit: Habit) => (
          <HabitCard
            habit={habit}
            onToggle={() => dispatch(toggleHabit(habit.id))}
            onDelete={() => dispatch(removeHabit(habit.id))}
          />
        )}
      />
    </div>
  );
};
