export default function ResultCard({ data }: { data: any }) {
  return (
    <div style={{ marginTop: 24, padding: 16, border: '1px solid #ddd', borderRadius: 8 }}>
      <h2 style={{ marginTop: 0 }}>{data.meal}</h2>
      <p><b>Estimated total:</b> {Math.round(data.totalCalories)} kcal</p>
      <ul>
        {data.breakdown?.map((b: any, i: number) => (
          <li key={i}>{b.ingredient}: {Math.round(b.calories)} kcal</li>
        ))}
      </ul>
    </div>
  )
}
