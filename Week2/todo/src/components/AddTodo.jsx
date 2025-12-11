import React from "react";

function AddTodo({ value, setValue, setTodos, todos }) {
  const handleAddTodo = () => {
    if (value.trim() === "") return;
    setTodos([...todos, { text: value }]);
    setValue("");
    alert("added");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAddTodo();
    }
  };

  return (
    <div className="ml-7 mr-7 gap-5 grid">
      <div>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          type="text"
          className="text-2xl p-3 border border-gray-400 outline-gray-400 rounded-lg w-full font-semibold"
          placeholder="add item..."
        />
      </div>

      <div>
        <button
          onClick={handleAddTodo}
          className="bg-[#202529] text-gray-300 p-2 rounded-lg pl-4 pr-4 text-xl uppercase font-medium"
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default AddTodo;
