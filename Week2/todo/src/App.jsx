import React, { useState } from "react";
import AddTodo from "./components/AddTodo";
import DisplayTodo from "./components/DisplayTodo";
function App() {
  const [value, setValue] = useState("");
  const [todos, setTodos] = useState([]);
  return (
    <div className="min-h-screen w-full bg-[#333] flex items-center justify-center">
      <div className="w-[50%] bg-white p-2">
        <div className="heading ">
          <h1 className="uppercase text-center text-6xl font-bold">
            Todo List
          </h1>
          <div className="flex items-center justify-center mt-5 mb-5  ">
            <hr className="text-gray-400 w-[90%]" />
          </div>
        </div>
        <AddTodo
          value={value}
          setValue={setValue}
          setTodos={setTodos}
          todos={todos}
        />
        <DisplayTodo
          value={value}
          setValue={setValue}
          setTodos={setTodos}
          todos={todos}
        />
      </div>
    </div>
  );
}

export default App;
