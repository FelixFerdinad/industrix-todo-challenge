import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// IMPORT BARU: Ambil TodoProvider (tanpa kurung kurawal karena export default)
import TodoProvider from './context/TodoProvider'; 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TodoProvider>
      <App />
    </TodoProvider>
  </StrictMode>,
);