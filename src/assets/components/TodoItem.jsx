import { useEffect, useRef } from "react";

function TodoItem({ value, deleteTodo }) {
  const cbRef = useRef(null);
  const cbStrikeRef = useRef(null);
  const timeoutRef = useRef(null);

  const finishTodo = () => {
    if (cbStrikeRef.current && cbRef.current) {
      if (cbRef.current.checked) {
        cbStrikeRef.current.classList.remove("w-0");
        cbStrikeRef.current.classList.add("w-full");
        timeoutRef.current = setTimeout(() => {
          deleteTodo();
        }, 2000);
      } else {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }
        cbStrikeRef.current.classList.remove("w-full");
        cbStrikeRef.current.classList.add("w-0");
      }
    }
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <label className="inline-flex items-center space-x-2 w-full bg-white p-3">
      <input
        ref={cbRef}
        type="checkbox"
        className="form-checkbox h-5 w-5 text-blue-600"
        onChange={finishTodo}
      />
      <div className="relative">
        <span className="text-gray-700 font-medium">{value}</span>
        <div
          ref={cbStrikeRef}
          className="h-[2px] top-1/2 bg-[#AB3428] absolute w-0 transition-[width] duration-2000"
        ></div>
      </div>
    </label>
  );
}

export default TodoItem;
