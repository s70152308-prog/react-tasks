import { useState } from 'react'
import Plate from './Plate.jsx'
import RecipeDialog from './RecipeDialog.jsx'
import { products, recipes } from './recipes.js'
import { useSavedList } from './useSavedList.js'

const recipeIds = recipes.map((recipe) => recipe.id)

export default function App() {
  const [have, toggleProduct, clearProducts] = useSavedList('products', products)
  const [favorites, toggleFavorite] = useSavedList('favorites', recipeIds)
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [quick, setQuick] = useState(false)
  const [openId, setOpenId] = useState(null)

  const opened = recipes.find((recipe) => recipe.id === openId)
  const missingFor = (recipe) =>
    recipe.ingredients.map(([name]) => name).filter((name) => !have.includes(name))

  // Сначала рецепты, для которых не хватает меньше всего продуктов.
  const visible = recipes
    .map((recipe) => ({ recipe, missing: missingFor(recipe) }))
    .filter(
      ({ recipe }) =>
        (!onlyFavorites || favorites.includes(recipe.id)) && (!quick || recipe.time <= 30),
    )
    .sort((a, b) => (have.length ? a.missing.length - b.missing.length : 0))

  return (
    <>
      <header className="hero">
        <div className="wrap">
          <h1>Что приготовить?</h1>
          <p>Отметьте продукты, которые есть дома. Подходящие рецепты поднимутся наверх.</p>
          <div className="products" role="group" aria-label="Продукты дома">
            {products.map((name) => (
              <button
                key={name}
                className="chip"
                aria-pressed={have.includes(name)}
                onClick={() => toggleProduct(name)}
              >
                {name}
              </button>
            ))}
          </div>
          {have.length > 0 && (
            <button className="text-button" onClick={clearProducts}>
              Сбросить выбор ({have.length})
            </button>
          )}
        </div>
      </header>

      <main className="wrap">
        <div className="bar">
          <h2>Рецепты</h2>
          <label>
            <input type="checkbox" checked={quick} onChange={() => setQuick(!quick)} />
            До 30 минут
          </label>
          <label>
            <input
              type="checkbox"
              checked={onlyFavorites}
              onChange={() => setOnlyFavorites(!onlyFavorites)}
            />
            Избранное ({favorites.length})
          </label>
        </div>

        {visible.length === 0 && (
          <p className="empty">
            {onlyFavorites && favorites.length === 0
              ? 'Здесь появятся рецепты, которые вы добавите в избранное.'
              : 'Таких рецептов нет. Снимите один из фильтров.'}
          </p>
        )}

        <ul className="grid">
          {visible.map(({ recipe, missing }) => (
            <li key={recipe.id} className="card">
              <Plate colors={recipe.colors} />
              <h3>
                <button className="card-open" onClick={() => setOpenId(recipe.id)}>
                  {recipe.title}
                </button>
              </h3>
              <p className="time">{recipe.time} минут</p>
              {have.length > 0 && (
                <p className={missing.length ? 'missing' : 'ready'}>
                  {missing.length ? `Не хватает: ${missing.join(', ').toLowerCase()}` : 'Всё есть, можно готовить'}
                </p>
              )}
              <button
                className="button favorite"
                aria-pressed={favorites.includes(recipe.id)}
                aria-label={`${recipe.title}: избранное`}
                onClick={() => toggleFavorite(recipe.id)}
              >
                {favorites.includes(recipe.id) ? 'В избранном' : 'В избранное'}
              </button>
            </li>
          ))}
        </ul>
      </main>

      {opened && (
        <RecipeDialog
          key={opened.id}
          recipe={opened}
          have={have}
          onClose={() => setOpenId(null)}
        />
      )}
    </>
  )
}
