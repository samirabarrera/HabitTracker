import React from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from './store'; 
import { useHabitStats } from './hooks/useHabitStats';
import { HabitForm } from './components/HabitForm';
import { HabitList } from './components/HabitList';
import './habitdashboard.css';

export const HabitDashboard: React.FC = () => {
  const habits = useSelector((state: RootState) => state.habits);

  const { totalHabits , completedHabits, progress } = useHabitStats(habits);

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Habit Tracker</h1>

      <div className="stats-section">
        <h2>Estadísticas</h2>
        <div className="stats-grid">
          <div className="stat-item">
            <h3>{totalHabits}</h3>
            <p>Total</p>
          </div>
          <div className="stat-item">
            <h3>{completedHabits}</h3>
            <p>Completados</p>
          </div>
          <div className="stat-item">
            <h3>{progress}%</h3>
            <p>Progreso</p>
          </div>
        </div>
      </div>

      <HabitForm />

      <hr style={{ margin: '30px 0', border: '0', borderTop: '1px solid #eee' }} />
      <HabitList />
    </div>
  );
};

export default HabitDashboard;