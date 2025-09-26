// src/features/todos/todoSlice.js
import { createSlice, nanoid } from "@reduxjs/toolkit";

const loadTodos = () => {
  const data = localStorage.getItem("todos");
  return data ? JSON.parse(data) : [];
};

const saveTodos = (todos) => {
  localStorage.setItem("todos", JSON.stringify(todos));
};

const todoSlice = createSlice({
  name: "todos",
  initialState: loadTodos(),
  reducers: {
    addTodo: {
      reducer: (state, action) => {
        state.push(action.payload);
        saveTodos(state);
      },
      prepare: (title, content) => ({
        payload: {
          id: nanoid(),
          title,
          content,
          status: "pending",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      }),
    },
    toggleStatus: (state, action) => {
      const todo = state.find((t) => t.id === action.payload);
      if (todo) {
        todo.status = todo.status === "pending" ? "done" : "pending";
        todo.updatedAt = new Date().toISOString();
      }
      saveTodos(state);
    },
    deleteTodo: (state, action) => {
      const newTodos = state.filter((t) => t.id !== action.payload);
      saveTodos(newTodos);
      return newTodos;
    },
  },
});

export const { addTodo, toggleStatus, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;
