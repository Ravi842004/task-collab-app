import { create } from "zustand";

export const useStore = create((set) => ({
  user: null,
  tasks: [],
  setTasks: (tasks) => set({ tasks })
}));