import { useState } from 'react';

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  const [filter, setFilter] = useState('Semua');

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'Aktif') return !task.completed;
    if (filter === 'Selesai') return task.completed;
    return true;
  });

  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <div>
      <p>
        {completedCount} dari {tasks.length} tugas selesai.
      </p>

      <div className="baris">
        {['Semua', 'Aktif', 'Selesai'].map((item) => (
          <button
            key={item}
            className={`tombol tombol-filter ${filter === item ? 'aktif' : ''}`}
            onClick={() => setFilter(item)}
            type="button"
          >
            {item}
          </button>
        ))}
      </div>

      {filteredTasks.length === 0 ? (
        <p className="kosong">
          Tidak ada tugas pada kategori ini.
        </p>
      ) : (
        <ul className="daftar-tugas">
          {filteredTasks.map((task) => (
            <li className="item-tugas" key={task.id}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
              />

              <span className={`judul-tugas ${task.completed ? 'selesai' : ''}`}>
                {task.title}
              </span>

              <span className={`badge badge-${task.priority}`}>
                {task.priority}
              </span>

              <button
                className="tombol tombol-hapus"
                type="button"
                onClick={() => onDeleteTask(task.id)}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
