import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type Habit } from "../../models/Habit";

const initialState: Habit[] = [];

export const habitSlice = createSlice({
    name: "habits",
    initialState,
    reducers: {
        addHabit: (state: Habit [], action: PayloadAction<Habit>) => {
            state.push(action.payload);
        },
        toggleHabit: (state: Habit [], action: PayloadAction<string>) => {
            const habit = state.find((habit) => habit.id === action.payload);
            if (habit) {
                habit.completed = !habit.completed;
            }
        },
        removeHabit: (state: Habit [], action: PayloadAction<string>) => {
            return state.filter((habit) => habit.id !== action.payload);
        },
    },
});

export const { addHabit, toggleHabit, removeHabit } = habitSlice.actions;
export default habitSlice.reducer;