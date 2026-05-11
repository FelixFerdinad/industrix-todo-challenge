import { useState, useEffect, useCallback } from 'react';
import { TodoContext } from './TodoContext';

const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  // Memberikan data awal agar Select tidak "No Data" saat API belum siap
  const [categories, setCategories] = useState([
    { id: 1, name: 'Frontend', label: 'Frontend', value: 'Frontend' },
    { id: 2, name: 'Backend', label: 'Backend', value: 'Backend' },
    { id: 3, name: 'SEO', label: 'SEO', value: 'SEO' },
    { id: 4, name: 'Tugas Kuliah', label: 'Tugas Kuliah', value: 'Tugas Kuliah' }
  ]);
  const [loading, setLoading] = useState(true);

  // 1. Fetching Data Awal (Mount)
  useEffect(() => {
    let isMounted = true;

    const loadInitialData = async () => {
      try {
        const [catRes, todoRes] = await Promise.all([
          fetch('/api/categories'),
          fetch('/api/todos'),
        ]);

        if (isMounted) {
          // --- Validasi & Parse Kategori ---
          if (catRes.ok) {
            try {
              const catData = await catRes.json();
              if (Array.isArray(catData) && catData.length > 0) {
                const formattedCats = catData.map(c => ({
                  ...c,
                  label: c.name || c.label,
                  value: c.name || c.value
                }));
                setCategories(formattedCats);
              }
            } catch (err) {
              console.error('Gagal memproses JSON kategori:', err);
            }
          } else {
            console.error(`Kategori API Error: ${catRes.status}`);
            // Tetap menggunakan data default di useState jika API gagal
          }

          // --- Validasi & Parse Todos ---
          if (todoRes.ok) {
            try {
              const todoData = await todoRes.json();
              // Pastikan data berupa Array sebelum masuk ke state
              setTodos(Array.isArray(todoData) ? todoData : []);
            } catch (err) {
              console.error('Gagal memproses JSON todo:', err);
              setTodos([]); // Fallback aman
            }
          } else {
            console.error(`Todos API Error: ${todoRes.status}`);
            setTodos([]); // Fallback aman saat server 500
          }

          setLoading(false);
        }
      } catch (error) {
        // Menangkap error jaringan (koneksi terputus/server mati total)
        console.error('Gagal memuat data awal (Network Error):', error);
        if (isMounted) {
          setTodos([]);
          setLoading(false);
        }
      }
    };

    loadInitialData();

    return () => {
      isMounted = false;
    };
  }, []);

  // 2. Fungsi Fetch Manual (Refresh)
  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/categories');
      
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        setCategories(data.map(c => ({
          ...c,
          label: c.name || c.label,
          value: c.name || c.value
        })));
      }
    } catch (error) {
      console.error('Gagal mengambil data kategori:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/todos');
      
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      
      const data = await response.json();
      setTodos(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Gagal mengambil data todo:', error);
      setTodos([]); // Pastikan kembali ke array kosong jika gagal
    } finally {
      setLoading(false);
    }
  }, []);

  // 3. Fungsi CRUD
  const addTodo = async (newTodo) => {
    try {
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTodo),
      });
      
      if (!response.ok) throw new Error(`Gagal menyimpan: ${response.status}`);
      
      const data = await response.json();
      setTodos((prevTodos) => [...prevTodos, data]);
    } catch (error) {
      console.error('Gagal menambahkan todo:', error);
    }
  };

  const updateTodo = async (id, updatedData) => {
    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData),
      });
      
      if (!response.ok) throw new Error(`Gagal update: ${response.status}`);
      
      const data = await response.json();
      setTodos((prevTodos) =>
        prevTodos.map((todo) => (todo.id === id ? data : todo))
      );
    } catch (error) {
      console.error('Gagal memperbarui todo:', error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      const response = await fetch(`/api/todos/${id}`, { method: 'DELETE' });
      
      if (!response.ok) throw new Error(`Gagal hapus: ${response.status}`);
      
      setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
    } catch (error) {
      console.error('Gagal menghapus todo:', error);
    }
  };

  const contextValue = {
    todos,
    categories,
    loading,
    fetchTodos,
    fetchCategories,
    addTodo,
    updateTodo,
    deleteTodo,
  };

  return (
    <TodoContext.Provider value={contextValue}>
      {children}
    </TodoContext.Provider>
  );
};

export default TodoProvider;