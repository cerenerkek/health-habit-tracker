import { useState, useEffect } from "react";
// Özel stiller (Grid ve Liste için)
import "./Exercise.css";

export default function Exercise() {
  const [exerciseType, setExerciseType] = useState("");
  const [duration, setDuration] = useState("");
  const [records, setRecords] = useState(() => {
    const saved = localStorage.getItem("exerciseRecords");
    return saved ? JSON.parse(saved) : [];
  });

  // LocalStorage'a kaydet
  useEffect(() => {
    localStorage.setItem("exerciseRecords", JSON.stringify(records));
  }, [records]);

  const addExercise = () => {
    if (!exerciseType || !duration) return;

    setRecords([
      ...records,
      { 
        id: Date.now(), 
        date: new Date().toLocaleDateString(),
        type: exerciseType,
        duration: parseFloat(duration)
      }
    ]);
    setExerciseType("");
    setDuration("");
  };

  // İstatistikler
  const today = new Date().toLocaleDateString();
  const todayRecords = records.filter(r => r.date === today);
  const dailyMinutes = todayRecords.reduce((sum, r) => sum + r.duration, 0);
  const dailyHours = (dailyMinutes / 60).toFixed(1);

  const weeklyTotal = records.reduce((sum, r) => sum + r.duration, 0);
  const weeklyAvg = records.length > 0
    ? ((weeklyTotal / records.length) / 60).toFixed(1)
    : 0;

  return (
    // index.css'ten gelen ana kapsayıcı
    <div className="page-container">
      
      {/* 1. STANDART BAŞLIK */}
      <div className="page-header">
        <h1>Exercise Tracker</h1>
        <p>Log your daily workouts and monitor progress</p>
      </div>

      {/* 2. VERİ GİRİŞİ (Beyaz Kutu) */}
      <div className="section-box">
        <h3 className="section-title">Add Workout</h3>
        {/* index.css'ten gelen form yapısı */}
        <div className="form-inline">
          <input
            type="text"
            placeholder="Activity (e.g. Running)"
            value={exerciseType}
            onChange={(e) => setExerciseType(e.target.value)}
            className="input-field"
            style={{flex: 2}} // Bu input biraz daha geniş olsun
          />
          <input
            type="number"
            placeholder="Mins"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="input-field"
            style={{flex: 1}}
          />
          <button onClick={addExercise} className="submit-btn">Add Log</button>
        </div>
      </div>

      {/* 3. İSTATİSTİKLER (Beyaz Kutu) */}
      <div className="section-box">
        <h3 className="section-title">Overview</h3>
        {/* Exercise.css'ten gelen grid */}
        <div className="exercise-stats-grid">
          <div className="exercise-stat-item">
            <span className="exercise-label">Today's Activity</span>
            <span className="exercise-value">{dailyHours} <small>hrs</small></span>
          </div>
          <div className="exercise-stat-item">
            <span className="exercise-label">Weekly Average</span>
            <span className="exercise-value">{weeklyAvg} <small>hrs</small></span>
          </div>
        </div>
      </div>

      {/* 4. GEÇMİŞ LİSTESİ (Beyaz Kutu) */}
      <div className="section-box">
        <h3 className="section-title">Workout History</h3>
        {records.length > 0 ? (
          <ul className="exercise-list">
            {[...records].reverse().map((r) => (
              <li key={r.id} className="exercise-item">
                <div className="exercise-info">
                  <span className="exercise-type-text">{r.type}</span>
                  <span className="exercise-date-text">{r.date}</span>
                </div>
                <div className="exercise-badge">
                  {r.duration} min
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{textAlign: 'center', color: '#999', padding: '10px'}}>No workouts recorded yet. Let's move! 🏃‍♀️</p>
        )}
      </div>

    </div>
  );
}