import React from "react";
import { type Habit }  from "../models/Habit";
import "./habitcard.css";

interface HabitCardProps {
  habit: Habit;
  onToggle(): void;
  onDelete(): void;
}

export const HabitCard: React.FC<HabitCardProps> = ({
  habit,
  onToggle,
  onDelete,
}) => {
  return (
    <div className={`habit-card ${habit.completed ? 'completed' : ''}`}>
      <h3 className="habit-title">
        {habit.name}
      </h3>

      <p className="habit-info">
        <strong>Categoría:</strong> {habit.category}
      </p>
      
      <p className="habit-info">
        <strong>Frecuencia:</strong> {habit.frequency}
      </p>

      <div className="habit-actions">
        <button 
          className="btn btn-toggle"
          onClick={onToggle}
        >
          {habit.completed ? 'Incompleto' : 'Completar'}
        </button>

        <button 
          className="btn btn-delete"
          onClick={onDelete}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
};