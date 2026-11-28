import { useRef, useState } from "react";

function UserInputs({ addNewItem }) {
  const taskRef = useRef();
  const dateRef = useRef();

  function submitTodo() {
    const task = taskRef.current.value;
    const date = dateRef.current.value;
    if (task.trim() === "" || date.trim() === "") return;
    addNewItem(task, date);
    taskRef.current.value = "";
    dateRef.current.value = "";

    taskRef.current.focus();
  }

  return (
    <div className="grid grid-cols-[50%_20%_20%] gap-4 w-full justify-center items-center">
      <input
        type="text"
        name="task"
        ref={taskRef}
        placeholder="Enter you task here"
        className="outline-2 rounded-md p-2"
        autoFocus
      />
      <input
        type="date"
        name="date"
        ref={dateRef}
        className="outline-2 rounded-md p-2"
      />
      <button
        onClick={submitTodo}
        className="outline-2 rounded-md p-2 cursor-pointer bg-green-500"
      >
        Submit
      </button>
    </div>
    )
}

export default UserInputs;
