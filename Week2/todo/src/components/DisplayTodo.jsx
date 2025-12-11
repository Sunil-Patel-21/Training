import React from "react";

function DisplayTodo({ todos }) {
  return (
    <div className="">
      {todos.length <= 0 ? (
        <h1 className="text-2xl text-gray-400 m-7">No Todos</h1>
      ) : (
        todos.map((item, index) => (
          <div
            key={index}
            className="bg-[#CDD4DA] m-7 flex gap-5 items-center justify-between h-20 border-2 border-gray-200 rounded-lg"
          >
            <h3 className="p-5 text-2xl font-medium text-gray-400 ">
              {item.text}
            </h3>
            <div className="flex gap-3 mr-5">
              <button className="bg-[#F8F9FA] text-[#0C1A52] p-2 rounded-lg pl-4 pr-4 text-xl  font-medium">
                Delete
              </button>
              <button className="bg-[#F8F9FA] text-[#0C1A52] p-2 rounded-lg pl-4 pr-4 text-xl  font-medium">
                Edit
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default DisplayTodo;
