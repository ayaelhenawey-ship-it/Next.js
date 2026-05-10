'use client';

import { useState, useEffect } from 'react';

interface Todo {
  id: number;
  todo: string;
  completed: boolean;
}

export default function CSRPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://dummyjson.com/todos?limit=5')
      .then((res) => res.json())
      .then((data) => {
        setTodos(data.todos);
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Client-Side Rendering (CSR)</h1>
      
      {loading ? (
        <p className="text-lg text-blue-600 font-semibold animate-pulse">Loading todos...</p>
      ) : (
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li key={todo.id} className="flex items-center gap-4 p-4 border rounded shadow-sm">
              <input 
                type="checkbox" 
                checked={todo.completed} 
                readOnly 
                className="w-5 h-5 cursor-pointer" 
              />
              <span className={todo.completed ? 'line-through text-gray-400' : 'text-gray-800 font-medium'}>
                {todo.todo}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}