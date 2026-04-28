import {create} from "zustand";
import {devtools} from "zustand/middleware";

export type Goal={id:number;name:string;description:string;dueDate:string};

type GoalStore={
  goals:Goal[];
  setGoals:(goals:Goal[])=>void;
  addGoal:(goal:Goal)=>void;
  removeGoal:(id:number)=>void;
};

export const useGoalStore=create<GoalStore>()(
  devtools((set)=>({
    goals:[],
    setGoals:(goals)=>set({goals},false,"setGoals"),
    addGoal:(goal)=>set((state)=>({goals:[...state.goals,goal]}),false,"addGoal"),
    removeGoal:(id)=>set((state)=>({goals:state.goals.filter(g=>g.id!==id)}),false,"removeGoal"),
  }),{name:"goal-store"})
);