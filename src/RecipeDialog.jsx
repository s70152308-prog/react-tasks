import { useEffect, useRef, useState } from 'react'
import Plate from './Plate.jsx'

const formatAmount = (value) =>
  value.toLocaleString('ru-RU', { maximumFractionDigits: value < 10 ? 1 : 0 })

export default function RecipeDialog({ recipe, have, onClose }) {
  const ref = useRef(null)
  const [servings, setServings] = useState(recipe.servings)

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby="recipe-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => event.target === ref.current && onClose()}
    >
      <div className="dialog-body">
        <div className="dialog-head">
          <Plate colors={recipe.colors} />
          <div>
            <h2 id="recipe-title">{recipe.title}</h2>
            <p>{recipe.time} минут</p>
          </div>
          <button className="button" onClick={onClose}>
            Закрыть
          </button>
        </div>

        <div className="columns">
          <section>
            <h3>Продукты</h3>
            <div className="servings">
              <button
                className="round"
                aria-label="Меньше порций"
                disabled={servings === 1}
                onClick={() => setServings(servings - 1)}
              >
                −
              </button>
              <span aria-live="polite">Порций: {servings}</span>
              <button
                className="round"
                aria-label="Больше порций"
                disabled={servings === 12}
                onClick={() => setServings(servings + 1)}
              >
                +
              </button>
            </div>
            <ul className="ingredients">
              {recipe.ingredients.map(([name, amount, unit]) => (
                <li key={name}>
                  <span>
                    {name}
                    {have.length > 0 && !have.includes(name) && <em>купить</em>}
                  </span>
                  <span>
                    {formatAmount((amount * servings) / recipe.servings)} {unit}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3>Как готовить</h3>
            <ol className="steps">
              {recipe.steps.map((step) => (
                <li key={step}>
                  <label>
                    <input type="checkbox" />
                    <span>{step}</span>
                  </label>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </dialog>
  )
}
