import {create} from "zustand";
import {devtools} from "zustand/middleware";

export type Task={id:number;name:string;description:string;dueDate:string};

type TaskStore={
  tasks:Task[];
  setTasks:(tasks:Task[])=>void;
  addTask:(task:Task)=>void;
  removeTask:(id:number)=>void;
};

export const useTaskStore=create<TaskStore>()(
  devtools((set)=>({
    tasks:[],
    setTasks:(tasks)=>set({tasks},false,"setTasks"),
    addTask:(task)=>set((state)=>({tasks:[...state.tasks,task]}),false,"addTask"),
    removeTask:(id)=>set((state)=>({tasks:state.tasks.filter(t=>t.id!==id)}),false,"removeTask"),
  }),{name:"task-store"})
);