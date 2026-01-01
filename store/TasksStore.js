import { create } from "zustand";

const LIST = ["myDay", "important", "planned", "assignedMe"];

class Task {
  constructor({
    id,
    title,
    description = "",
    isCompleted = false,
    isImportant = false,
    list,
  }) {
    this.id = id ?? Math.random().toString(36).substr(2, 9);
    this.title = title;
    this.description = description;
    this.isCompleted = isCompleted;
    this.isImportant = isImportant;
    this.list = list;
  }
}

// Create a store
const useStore = create((set, get) => ({
  myDay: [],
  important: [],
  planned: [],
  assignedMe: [],

  // Add a task to any list dynamically based on list property
  addTask: (task) => {
    console.log("addTask called with:", task);
    if (!task.list || !LIST.includes(task.list)) {
      console.error(`Invalid list: ${task.list}`);
      return;
    }
    set((state) => {
      console.log("Adding to", task.list, "Current length:", state[task.list].length);
      return {
        [task.list]: [...state[task.list], task]
      };
    });
  },

  // Add a task to myDay
  addMyDay: (task) => set((state) => ({ myDay: [...state.myDay, task] })),
  // Remove a task from myDay by id
  removeMyDay: (id) =>
    set((state) => ({ myDay: state.myDay.filter((task) => task.id !== id) })),
  // Update a task in myDay by id
  updateMyDay: (id, updatedTask) =>
    set((state) => ({
      myDay: state.myDay.map((task) =>
        task.id === id ? { ...task, ...updatedTask } : task
      ),
    })),

  // Add a task to important
  addImportant: (task) =>
    set((state) => ({ important: [...state.important, task] })),
  // Remove a task from important by id
  removeImportant: (id) =>
    set((state) => ({
      important: state.important.filter((task) => task.id !== id),
    })),
  // Update a task in important by id
  updateImportant: (id, updatedTask) =>
    set((state) => ({
      important: state.important.map((task) =>
        task.id === id ? { ...task, ...updatedTask } : task
      ),
    })),

  // Add a task to planned
  addPlanned: (task) => set((state) => ({ planned: [...state.planned, task] })),
  // Remove a task from planned by id
  removePlanned: (id) =>
    set((state) => ({
      planned: state.planned.filter((task) => task.id !== id),
    })),
  // Update a task in planned by id
  updatePlanned: (id, updatedTask) =>
    set((state) => ({
      planned: state.planned.map((task) =>
        task.id === id ? { ...task, ...updatedTask } : task
      ),
    })),

  // Add a task to assignedMe
  addAssigned: (task) =>
    set((state) => ({ assignedMe: [...state.assignedMe, task] })),
  // Remove a task from assignedMe by id
  removeAssigned: (id) =>
    set((state) => ({
      assignedMe: state.assignedMe.filter((task) => task.id !== id),
    })),
  // Update a task in assignedMe by id
  updateAssigned: (id, updatedTask) =>
    set((state) => ({
      assignedMe: state.assignedMe.map((task) =>
        task.id === id ? { ...task, ...updatedTask } : task
      ),
    })),

  // Get all tasks from all lists
  getAllTasks: () => {
    const state = get();
    return [
      ...state.myDay,
      ...state.important,
      ...state.planned,
      ...state.assignedMe,
    ];
  },

  // Move a task from one list to another
  moveTask: (id, fromList, toList) => {
    const state = get();
    const task = state[fromList].find((t) => t.id === id);
    if (!task || !LIST.includes(toList)) return;
    set((state) => ({
      [fromList]: state[fromList].filter((t) => t.id !== id),
      [toList]: [...state[toList], { ...task, list: toList }],
    }));
  },

  // Toggle task completion status - searches all lists
  toggleTaskCompletion: (id) => {
    const state = get();
    // Find which list contains the task
    for (const listName of LIST) {
      const task = state[listName].find((t) => t.id === id);
      if (task) {
        // Found the task, toggle its completion status
        set((state) => ({
          [listName]: state[listName].map((t) =>
            t.id === id ? { ...t, isCompleted: !t.isCompleted } : t
          ),
        }));
        return;
      }
    }
    console.warn(`Task with id ${id} not found in any list`);
  },

  // Clear all tasks from a list
  clearList: (listName) => {
    if (LIST.includes(listName)) {
      set({ [listName]: [] });
    }
  },
}));

export { LIST, Task, useStore };
export default useStore;
