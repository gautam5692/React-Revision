function TodoItem({id, task, date, deleteItem}) {
  return <div className="w-full grid grid-cols-[50%_20%_20%] gap-4 justify-center items-center mb-2">
    <p className="p-2 outline-2 rounded-md">{task}</p>
    <p className="p-2 outline-2 rounded-md">{date}</p>
    <div className="flex justify-between items-center">
      <button className="cursor-pointer w-9/20 p-2 outline-2 rounded-md bg-blue-500">Edit</button>
      <button className="cursor-pointer w-9/20 p-2 outline-2 rounded-md bg-red-500" onClick={() => deleteItem(id)}>Delete</button>
    </div>
  </div>
}

export default TodoItem;