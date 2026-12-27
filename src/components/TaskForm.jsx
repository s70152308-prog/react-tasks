import { useState } from 'react'
import { PRIORITIES } from '../constants.js'

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('medium')
  const [due, setDue] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!title.trim()) return
    onAdd({ title: title.trim(), priority, due })
    setTitle('')
    setDue('')
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        className="form-title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Что нужно сделать?"
        aria-label="Название задачи"
        maxLength={200}
      />
      <select
        value={priority}
        onChange={(event) => setPriority(event.target.value)}
        aria-label="Приоритет"
      >
        {Object.entries(PRIORITIES).map(([key, label]) => (
          <option key={key} value={key}>
            {label}
          </option>
        ))}
      </select>
      <input
        type="date"
        value={due}
        onChange={(event) => setDue(event.target.value)}
        aria-label="Срок"
      />
      <button className="button primary" disabled={!title.trim()}>
        Добавить
      </button>
    </form>
  )
}
