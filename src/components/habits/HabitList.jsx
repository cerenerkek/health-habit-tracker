// CSS importu YOK! (Habits.jsx üzerinden Habits.css yükleniyor)

export default function HabitList({ habits, onToggle, onDelete }) {
  if (habits.length === 0) {
    return (
      <div style={{textAlign: 'center', color: '#999', padding: '10px'}}>
        No habits yet. Start small! 🌱
      </div>
    );
  }

  return (
    <ul className="habits-list">
      {[...habits].reverse().map((habit) => (
        <li 
          key={habit.id} 
          className={`habit-item ${habit.done ? "done" : ""}`}
        >
          <div className="habit-content" onClick={() => onToggle(habit.id)}>
            <input
              type="checkbox"
              checked={habit.done}
              readOnly
              className="habit-checkbox"
            />
            <span className="habit-text">{habit.text}</span>
          </div>
          
          <button 
            onClick={(e) => {
              e.stopPropagation(); // Listeye tıklamayı engelle
              onDelete(habit.id);
            }} 
            className="habit-delete-btn"
            title="Delete Habit"
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}