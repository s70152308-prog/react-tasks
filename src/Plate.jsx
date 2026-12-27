// Рисунок тарелки: кусочки раскладываются по спирали, цвета берутся из рецепта.
export default function Plate({ colors: [base, ...pieces] }) {
  return (
    <svg className="plate" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="96" fill="#fff" />
      <circle cx="100" cy="100" r="76" fill="#e9ece4" />
      <circle cx="100" cy="100" r="68" fill={base} />
      {Array.from({ length: 24 }, (_, i) => {
        const angle = i * 2.4
        const distance = 11.5 * Math.sqrt(i + 0.6)
        const x = 100 + distance * Math.cos(angle)
        const y = 100 + distance * Math.sin(angle)
        return (
          <rect
            key={i}
            x={x - 7}
            y={y - 5}
            width={14}
            height={10}
            rx={i % 3 === 0 ? 5 : 2.5}
            fill={pieces[i % pieces.length]}
            transform={`rotate(${i * 47} ${x} ${y})`}
          />
        )
      })}
    </svg>
  )
}
