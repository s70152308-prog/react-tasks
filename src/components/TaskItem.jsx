import { useState } from 'react'
import { PRIORITIES } from '../constants.js'

// Дата в формате ГГГГ-ММ-ДД по местному времени.
const today = () => new Date().toLocaleDateString('sv-SE')

const formatDate = (date) =>
  new Date(`${date}T00:00`).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })

export default function TaskItem({ task, onUpdate, onRemove }) {
  // null означает, что задача сейчас не редактируется.
  const [draft, setDraft] = useState(null)
  const overdue = task.due && !task.done && task.due < today()

  const save = (event) => {
    event.preventDefault()
    if (draft.trim()) onUpdate(task.id, { title: draft.trim() })
    setDraft(null)
  }

  if (draft !== null) {
    return (
      <li className="task">
        <form className="edit" onSubmit={save}>
          <input
            autoFocus
            value={draft}
            maxLength={200}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => event.key === 'Escape' && setDraft(null)}
            aria-label="Новое название"
          />
          <button className="button primary">Сохранить</button>
          <button className="button" type="button" onClick={() => setDraft(null)}>
            Отмена
          </button>
        </form>
      </li>
    )
  }

  return (
    <li className={task.done ? 'task done' : 'task'}>
      <label className="task-main">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onUpdate(task.id, { done: !task.done })}
        />
        <span>
          <span className="task-title">{task.title}</span>
          <span className="task-meta">
            <span className={`priority ${task.priority}`}>{PRIORITIES[task.priority]}</span>
            {task.due && (
              <span className={overdue ? 'overdue' : undefined}>
                {overdue ? 'Просрочено: ' : 'Срок: '}
                {formatDate(task.due)}
              </span>
            )}
          </span>
        </span>
      </label>
      <button className="link" onClick={() => setDraft(task.title)}>
        Изменить
      </button>
      <button className="link danger" onClick={() => onRemove(task.id)}>
        Удалить
      </button>
    </li>
  )
}
