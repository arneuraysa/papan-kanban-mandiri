import { useState, useEffect } from 'react';
import './App.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('kanban-mandiri-tasks');
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            title: 'Contoh Tugas Awal dari PRD',
            priority: 'Tinggi',
            completed: false,
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem('kanban-mandiri-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  const handleToggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="wadah">
      <header className="header-app">
<<<<<<< HEAD
=======
        <h1>Papan Kanban Praktikum Web</h1>
>>>>>>> e149c400413632822eac8b8f5663a8bb2d0681b7
        <p>Spec-Driven Vibe Coding, GitHub Workflow & Vercel</p>
      </header>

      <section className="kartu">
        <h2>Tambah Tugas Baru</h2>
        <TaskForm onAddTask={handleAddTask} />
      </section>

      <section className="kartu">
        <h2>Daftar Tugas</h2>
        <TaskList
          tasks={tasks}
          onToggleTask={handleToggleTask}
          onDeleteTask={handleDeleteTask}
        />
      </section>
    </div>
  );
}

export default App;
