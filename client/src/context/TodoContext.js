import { createContext, useContext } from 'react';

// 1. Membuat gudang context
export const TodoContext = createContext();

// 2. Custom hook untuk mempermudah pemanggilan di App.jsx
export const useTodo = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodo harus digunakan di dalam TodoProvider');
  }
  return context;
};