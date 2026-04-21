import { useEffect, useState } from 'react';

const TodoApp = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem('todos')) || [];
    setTodos(storedTodos);
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (inputValue) {
      setTodos([...todos, { text: inputValue, completed: false }];
      setInputValue('');
    }
  };

  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  const toggleTodo = (index) => {
    const newTodos = todos.map((todo, i) => {
      if (i === index) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    setTodos(newTodos);
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-xl font-bold mb-4">Todo List</h1>
      <input
        type="text"
        className="border rounded p-2 w-full mb-2"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Add a new todo"
      />
      <button onClick={addTodo} className="bg-blue-500 text-white py-2 px-4 rounded">Add Todo</button>
      <ul className="mt-4">
        {todos.map((todo, index) => (
          <li key={index} className="flex justify-between items-center my-2">
            <span className={todo.completed ? 'line-through' : ''}>{todo.text}</span>
            <div>
              <button onClick={() => toggleTodo(index)} className="bg-green-500 text-white py-1 px-3 rounded mr-2">{todo.completed ? 'Undo' : 'Complete'}</button>
              <button onClick={() => deleteTodo(index)} className="bg-red-500 text-white py-1 px-3 rounded">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;