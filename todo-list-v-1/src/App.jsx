import { useState } from "react";
import UserInputs from "./components/Inputs";
import TodoItem from "./components/TodoItem";



function App() {
  const fetchFromLocalStorage = localStorage.getItem("myTodos") ? JSON.parse(localStorage.getItem("myTodos")) : [];
  const [todoItems, setTodoItems] = useState(fetchFromLocalStorage);
  
    function handleAddNewItem(task, date) {
      const newTodoItems = [...todoItems, {id: (todoItems.length), task: task, date: date}];
      setTodoItems(newTodoItems);
      localStorage.setItem("myTodos", JSON.stringify(newTodoItems));
    }

    function handleDeleteItem(id) {
      const newTodoItems = todoItems.filter((item) => item.id != id);
      setTodoItems(newTodoItems);
      localStorage.setItem("myTodos", JSON.stringify(newTodoItems));
    }

  return (
    <div className="h-dvh w-dvw flex flex-col justify-center items-center gap-10">
      <h1 className="text-4xl">Todo App</h1>
      <div className="h-2/3 w-2/3 flex flex-col justify-center">
        <UserInputs addNewItem={handleAddNewItem} />
        <div className="mt-4 py-2 rounded-md w-full overflow-auto h-9/10">
        {todoItems.map((todo, index) => ( 
          <TodoItem key={index} task={todo.task} date={todo.date} id={todo.id} deleteItem={handleDeleteItem} />
        ))}
        </div>
      </div>
    </div>
  );
}

export default App;
