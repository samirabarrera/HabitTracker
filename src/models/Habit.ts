export interface Habit {
    id: string;
    name: string;
    category: "health" | "productivity" | "mindset" | "fitness" | "other";
    frequency: "daily" | "weekly" | "monthly";
    completed: boolean;
}

export const formatHabit = (h: Habit): string => {
    return `Hábito: ${h.name} - ${h.category} - ${h.frequency}`
}