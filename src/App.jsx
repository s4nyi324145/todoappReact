import { useState, useEffect } from "react";
import { Spinner } from "./assets/Spinner";
import "./App.css"; 

function InputBar({ task, setTask, tasks, setTasks }) {
  function handleChange(e) {
    setTask(e.target.value);
  }

  function handleClick() {
    if (!task) return alert("Give a title for your task");

    setTasks((t) => [
      {
        id: crypto.randomUUID(),
        task: task,
        isReady: false,
        isEditing: false,
        priority: "Low"
      },
      ...t,
    ]);

    setTask("");
  }

  return (
    <div className="input-bar-container">
      <input
        type="text"
        placeholder="What needs to be done?"
        onChange={handleChange}
        value={task}
        className="main-input"
      />
      <button
        type="button"
        onClick={handleClick}
        className="add-btn"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
          className="icon-svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4.5v15m7.5-7.5h-15"
          />
        </svg>
      </button>
    </div>
  );
}

function TaskEdit({ value, tasks, setTasks, id }) {
  const [newValue, setNewValue] = useState(value);

  function saveEdit(newText) {
    if (newText.trim() === '') return;
    setTasks(tasks.map(t => t.id === id ? { ...t, task: newText, isEditing: false } : t));
  }

  return (
    <div className="edit-container">
      <input
        type="text"
        value={newValue}
        onChange={(e) => setNewValue(e.target.value)}
        autoFocus
        className="edit-input"
      />
      <button
        onClick={() => saveEdit(newValue)}
        className="save-btn"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="icon-svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </button>
    </div>
  );
}


function EditPriority({ priority, setPriority }) {
  return (
    <select
      value={priority}
     
      onChange={(e) => setPriority && setPriority(e.target.value)}
      className="styled-select"
    >
      <option value="Low">Low</option>
      <option value="Medium">Medium</option>
      <option value="High">High</option>
    </select>
  );
}

function TaskList({ tasks, setTasks, toggleReady, deleteTask, editTask }) {
  
 
  function updatePriority(id, newPriority) {
    setTasks(tasks.map(t => t.id === id ? { ...t, priority: newPriority } : t));
  }

  return (
    <ul className="task-list">
      {tasks.map((t) => (
        <li
          key={t.id}
          className={`task-item ${t.isReady ? "completed" : ""}`}
        >
          <div className="task-content">
          
            <div className="checkbox-wrapper">
              <input
                type="checkbox"
                checked={t.isReady}
                onChange={() => toggleReady(t.id)}
                className="custom-checkbox"
              />
              <div className="checkbox-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="icon-svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>

         
            <div className="text-column">
              <span className="task-text">
                {t.isEditing ? (
                  <TaskEdit value={t.task} tasks={tasks} setTasks={setTasks} id={t.id} />
                ) : (
                  t.task
                )}
              </span>
              {t.isReady && (
                <span className="completed-badge">
                  Completed
                </span>
              )}
            </div>
          </div>

       
          <button
            onClick={() => deleteTask(t.id)}
            className="action-btn delete"
            title="Delete Task"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="icon-svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
              />
            </svg>
          </button>

          <button
            onClick={() => editTask(t.id)}
            className="action-btn edit"
            title="Edit Task"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="icon-svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.862 3.487a1.5 1.5 0 012.121 2.121L7.5 17.091H4v-3.5l12.862-9.104z"
              />
            </svg>
          </button>

         
          {t.isEditing ? (
            <EditPriority 
              priority={t.priority} 
              setPriority={(val) => updatePriority(t.id, val)} 
            />
          ) : (
            <span className={`priority-badge ${t.priority.toLowerCase()}`}>
              {t.priority}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

function ProgressBar({ tasks }) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.isReady).length;
  const progress = total === 0 ? 0 : (done / total) * 100;

  return (
    <div className="progress-section">
      <div className="progress-labels">
        <span className="label-text">Progress</span>
        <span className="percentage-text">
          {Math.round(progress)}%
        </span>
      </div>
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}

function Filter({ filter, setFilteredTasks, setFilter, tasks }) {
  useEffect(() => {
    if (filter === "Completed") {
      setFilteredTasks(tasks.filter(task => task.isReady));
    } else if (filter === "Active") {
      setFilteredTasks(tasks.filter(task => !task.isReady));
    } else {
      setFilteredTasks(tasks);
    }
  }, [filter, tasks]);

  return (
    <div className="filter-container">
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="styled-select"
      >
        <option value="All">All</option>
        <option value="Active">Active</option>
        <option value="Completed">Completed</option>
      </select>
    </div>
  );
}

function DeleteCompletedTask({ tasks, setTasks }) {
  function handleDelete() {
    setTasks(tasks.filter(task => !task.isReady));
  }

  return (
    <button
      onClick={handleDelete}
      className="delete-completed-btn"
    >
      Delete all Completed Tasks
    </button>
  );
}

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [isLoading, setIsLoading] = useState(false);
  const [filter, setFilter] = useState('All');
  const [filteredTasks, setFilteredTasks] = useState(tasks);

  function deleteTask(id) {
    setTasks((t) => t.filter((task) => task.id !== id));
  }

  function editTask(id) {
    setTasks(tasks.map((task) => task.id === id ? { ...task, isEditing: !task.isEditing } : task));
  }

  function toggleReady(id) {
    setTasks((t) =>
      t
        .map((task) =>
          task.id === id ? { ...task, isReady: !task.isReady } : task
        )
        .sort((a, b) => a.isReady - b.isReady)
    );
  }

  function getData() {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
    setIsLoading(false);
  }

  useEffect(() => getData(), []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="app-container">
    
      <div className="bg-blob"></div>

    
      <div className="header-section">
        <h1 className="app-title">
          Task<span className="highlight">Master</span>
        </h1>
        <p className="app-subtitle">
          Focus on what matters. Get things done.
        </p>
      </div>

      <InputBar
        task={task}
        setTask={setTask}
        tasks={tasks}
        setTasks={setTasks}
      />

      <ProgressBar tasks={tasks} />

      <Filter 
        filter={filter} 
        setFilteredTasks={setFilteredTasks} 
        setFilter={setFilter} 
        tasks={tasks} 
        setTasks={setTasks}
      />

      {isLoading ? (
        <div style={{ marginTop: '2.5rem' }}>
          <Spinner />
        </div>
      ) : (
        <TaskList
          tasks={filteredTasks}
          toggleReady={toggleReady}
          deleteTask={deleteTask}
          editTask={editTask}
          setTasks={setTasks}
        />
      )}

      {/* Stats Footer */}
      <div className="stats-footer">
        {tasks.length} Tasks Total •{" "}
        <span className="stats-highlight">
          {tasks.filter((t) => t.isReady).length} Completed
        </span>
      </div>

      <DeleteCompletedTask tasks={tasks} setTasks={setTasks} />
    </div>
  );
}

export default App;