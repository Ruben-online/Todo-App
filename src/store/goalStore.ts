import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { getGoals, addGoal, deleteGoal } from "./API/goalAPI";

export type Goal = {
  _id?: string;
  name: string;
  description: string;
  dueDate: string;
};

type GoalStore = {
  goals: Goal[];
  loadGoals: () => Promise<void>;
  createGoal: (goal: Goal) => Promise<void>;
  removeGoal: (id: string) => Promise<void>;
};

export const useGoalStore = create<GoalStore>()(
  devtools((set, get) => ({
    goals: [],

    loadGoals: async () => {
      const data = await getGoals();
      set({ goals: data });
    },

    createGoal: async (goal) => {
      const newGoal = await addGoal(goal);
      set({ goals: [...get().goals, newGoal] });
    },

    removeGoal: async (id) => {
      await deleteGoal(id);
      set({
        goals: get().goals.filter((g) => g._id !== id),
      });
    },
  }))
);