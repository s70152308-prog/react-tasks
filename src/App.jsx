import { useEffect, useState } from 'react'
import TaskForm from './components/TaskForm.jsx'
import TaskItem from './components/TaskItem.jsx'
import { FILTERS } from './constants.js'
import { useLocalStorage } from './useLocalStorage.js'

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

export default function App() {
  const [tasks, setTasks] = useLocalStorage('react-tasks:tasks', [])
  const [theme, setTheme] = useLocalStorage('react-tasks:theme', prefersDark ? 'dark' : 'light')
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const doneCount = tasks.filter((task) => task.done).length
  const query = search.trim().toLowerCase()
  const visibleTasks = tasks.filter(
    (task) =>
      (filter === 'all' || (filter === 'done') === task.done) &&
      task.title.toLowerCase().includes(query),
  )

  const addTask = (task) =>
    setTasks((prev) => [{ ...task, id: Date.now(), done: false }, ...prev])

  const updateTask = (id, changes) =>
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, ...changes } : task)))

  const removeTask = (id) => setTasks((prev) => prev.filter((task) => task.id !== id))

  const clearDone = () => setTasks((prev) => prev.filter((task) => !task.done))

  return (
    <main className="app">
      <header className="header">
        <div>
          <h1>Мои задачи</h1>
          <p className="muted">
            {tasks.length ? `Готово ${doneCount} из ${tasks.length}` : 'Список пока пуст'}
          </p>
        </div>
        <button className="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
        </button>
      </header>

      <progress
        className="progress"
        value={doneCount}
        max={tasks.length || 1}
        aria-label="Выполнено задач"
      />

      <TaskForm onAdd={addTask} />

      <div className="toolbar">
        <div className="filters" role="group" aria-label="Фильтр задач">
          {Object.entries(FILTERS).map(([key, label]) => (
            <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>
              {label}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Поиск"
          aria-label="Поиск задач"
        />
      </div>

      {visibleTasks.length > 0 ? (
        <ul className="list">
          {visibleTasks.map((task) => (
            <TaskItem key={task.id} task={task} onUpdate={updateTask} onRemove={removeTask} />
          ))}
        </ul>
      ) : (
        <p className="empty">
          {tasks.length ? 'По этим условиям задач нет.' : 'Добавьте первую задачу в поле выше.'}
        </p>
      )}

      {doneCount > 0 && (
        <button className="button" onClick={clearDone}>
          Удалить готовые ({doneCount})
        </button>
      )}
    </main>
  )
}
