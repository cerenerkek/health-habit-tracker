// CSS importu YOK! (Calories.jsx üzerinden Calories.css yükleniyor)

export default function FoodList({ foods }) {
  if (foods.length === 0) {
    return (
      <div style={{textAlign: 'center', color: '#999', padding: '10px'}}>
        No food records yet. Start tracking! 🍎
      </div>
    );
  }

  return (
    <ul className="calories-list">
      {[...foods].reverse().map((f) => (
        <li key={f.id} className="calories-item">
          <span className="calories-info">
             {f.name}
          </span>
          <span className="calories-badge">
            {f.calories} kcal
          </span>
        </li>
      ))}
    </ul>
  );
}