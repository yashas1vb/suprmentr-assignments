import React, { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add Task
  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setTask("");
  };

  // Delete Task
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div style={styles.container}>
      <h1>📝 Task Manager</h1>

      <div style={styles.inputBox}>
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={styles.input}
        />
        <button onClick={addTask} style={styles.addBtn}>
          Add
        </button>
      </div>

      <ul style={styles.list}>
        {tasks.map((t, index) => (
          <li key={index} style={styles.item}>
            {t}
            <button
              onClick={() => deleteTask(index)}
              style={styles.deleteBtn}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial"
  },
  inputBox: {
    marginBottom: "20px"
  },
  input: {
    padding: "10px",
    width: "200px"
  },
  addBtn: {
    padding: "10px",
    marginLeft: "10px",
    cursor: "pointer"
  },
  list: {
    listStyle: "none",
    padding: 0
  },
  item: {
    margin: "10px",
    fontSize: "18px"
  },
  deleteBtn: {
    marginLeft: "10px",
    cursor: "pointer",
    background: "red",
    color: "white",
    border: "none",
    padding: "5px"
  }
};

export default App;