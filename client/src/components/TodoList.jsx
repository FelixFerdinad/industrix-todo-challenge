import { useContext } from 'react';
import { TodoContext } from '../context/TodoContext'; // Import kuncinya (file .js)

const TodoList = () => {
  // Ambil barang-barang yang kita butuhkan dari gudang
  const { todos, loading, deleteTodo } = useContext(TodoContext);

  if (loading) return <p>Sedang mengambil data dari server...</p>;

  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <p>Tidak ada tugas hari ini. Santai dulu!</p>
      ) : (
        todos.map((todo) => (
          <div key={todo.id} className="todo-item">
            <span>{todo.title}</span>
            <button onClick={() => deleteTodo(todo.id)}>Hapus</button>
          </div>
        ))
      )}
    </div>
  );
};

export default TodoList;