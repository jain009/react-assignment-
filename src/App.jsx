import { useState } from "react";


function App() {
  const [count, setCount] = useState(0);
  
  const [tasks, setTasks] = useState([]);

  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim() !== "") {
      setTasks([...tasks, input]);
      setInput("");
    }
  };
  const deleteTask = (item) => {
    const updatedTasks = tasks.filter((_,i) => i !== item);
    setTasks(updatedTasks);
  };

  return (
    <>
      <div>
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
     <div >
      <h2>To-Do List</h2>
      <div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task"
        />
        <button onClick={addTask}>Add</button>
      </div>
      <ul >
        {tasks.map((task, index) => (
          <li key={index}>
            {task}
            <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
    </>
  );
}

export default App;
