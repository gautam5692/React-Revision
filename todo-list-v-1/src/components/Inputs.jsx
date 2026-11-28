import { useState } from "react";

function UserInputs({addNewItem}) {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");

  function handleTaskInput(event) {
    setTask(event.target.value);
  }

  function handleDateInput(event) {
    setDate(event.target.value);
  }

  function submitTodo() {
    if (task.trim() === "" || date.trim() === "") return;
    addNewItem(task, date);
    setTask("");
    setDate("");
  }

  return <div className="grid grid-cols-[50%_20%_20%] gap-4 w-full justify-center items-center">
    <input type="text" placeholder="Enter you task here" onChange={handleTaskInput} className="outline outline-2 rounded-md p-2" value={task === "" ? "" : task} />
    <input type="date" onChange={handleDateInput} className="outline outline-2 rounded-md p-2" value={date === "" ? "" : date} />
    <button onClick={submitTodo} className="outline outline-2 rounded-md p-2 cursor-pointer bg-green-500">Submit</button>
  </div>
}


export default UserInputs;