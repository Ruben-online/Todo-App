import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { getTasks, addTask, deleteTask } from "./API/taskAPI";

export type Task = {
  _id?: string;
  name: string;
  description: string;
  dueDate: string;
};

type TaskStore = {
  tasks: Task[];
  loadTasks: () => Promise<void>;
  createTask: (task: Task) => Promise<void>;
  removeTask: (id: string) => Promise<void>;
};

export const useTaskStore = create<TaskStore>()(
  devtools((set, get) => ({
    tasks: [],

    loadTasks: async () => {
      const data = await getTasks();
      set({ tasks: data });
    },

    createTask: async (task) => {
      const newTask = await addTask(task);
      set({ tasks: [...get().tasks, newTask] });
    },

    removeTask: async (id) => {
      await deleteTask(id);
      set({
        tasks: get().tasks.filter((t) => t._id !== id),
      });
    },
  }))
);