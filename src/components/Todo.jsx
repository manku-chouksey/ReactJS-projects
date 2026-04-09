import { useState } from "react";

function Todo() {
  // state for input text
  const [task, setTask] = useState("");

  // state for task list
  const [tasks, setTasks] = useState([]);

  // add task function
  const addTask = () => {
    if (task.trim() === "") return; // avoid empty task

    setTasks([...tasks, task]); // add new task
    setTask(""); // clear input
  };

  // delete task function
  const deleteTask = (indexToDelete) => {
    const updatedTasks = tasks.filter(
      (_, index) => index !== indexToDelete
    );
    setTasks(updatedTasks);
  };

  return (
    <div>
      <h2>Todo App</h2>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((t, index) => (
          <li key={index}>
            {t}
            <button onClick={() => deleteTask(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;