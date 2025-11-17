import { PaperAirplaneIcon } from "@heroicons/react/16/solid";
import TodoItem from "./assets/components/TodoItem";
import "./App.css";
import { useEffect, useState, useCallback } from "react";
import { nanoid } from "nanoid";
import TodoInput from "./assets/components/TodoInput";

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [todoText, setTodoText] = useState("");
  const addTodo = useCallback(() => {
    if (todoText != "") {
      setTodos((prevTodos) => [{ id: nanoid(), todo: todoText }, ...prevTodos]);
      setTodoText("");
    }
  }, [todoText]);

  const deleteTodo = (value) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== value));
  };

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Enter") {
        addTodo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [addTodo]);

  return (
    <div className="w-full md:w-175 mx-auto px-4 py-5 flex flex-col">
      <h1 className="text-3xl text-center font-bold text-[#262730]">
        To-do List
      </h1>
      <h3 className="text-sm text-center mb-8">
        Created by. Michael Andreas Prasetio
      </h3>
      <TodoInput
        onChange={(e) => setTodoText(e.target.value)}
        value={todoText}
        onSend={addTodo}
      />
      <div className="todo-list flex flex-col gap-3">
        {todos.map((value) => {
          return (
            <TodoItem
              key={value.id}
              value={value.todo}
              deleteTodo={() => {
                deleteTodo(value.id);
              }}
            />
          );
        })}
        {todos.length === 0 ? <p className="text-center">No todos yet.</p> : ""}
      </div>
    </div>
  );
}

export default App;
