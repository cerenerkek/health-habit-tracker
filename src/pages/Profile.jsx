import { useState } from "react";
import Header from "../components/layout/Header"; 
import "./Profile.css";

export default function Profile() {
  const [userData] = useState(() => ({
    foods: JSON.parse(localStorage.getItem("foods") || "[]"),
    sleepRecords: JSON.parse(localStorage.getItem("sleepRecords") || "[]"),
    exerciseRecords: JSON.parse(localStorage.getItem("exerciseRecords") || "[]"),
    habits: JSON.parse(localStorage.getItem("habits") || "[]")
  }));

  // İstatistikler
  const totalCalories = userData.foods.reduce((sum, f) => sum + f.calories, 0);
  const avgSleep = userData.sleepRecords.length > 0
    ? (userData.sleepRecords.reduce((sum, r) => sum + r.hours, 0) / userData.sleepRecords.length).toFixed(1)
    : 0;
  const totalExercise = userData.exerciseRecords.reduce((sum, r) => sum + r.duration, 0);
  const completedHabits = userData.habits.filter(h => h.done).length;
  const habitsPercentage = userData.habits.length > 0
    ? ((completedHabits / userData.habits.length) * 100).toFixed(0)
    : 0;

  return (
    <div className="page-container">
      <Header />
      
      <div className="page-header">
        <h1>My Profile</h1>
        <p>Your complete health history and progress</p>
      </div>

      {/* PROFIL KARTI */}
      <div className="section-box profile-card-center">
        <img src="https://picsum.photos/seed/picsum/150/" alt="Profile" className="profile-avatar" />
        <h2 className="profile-name">Ceren</h2>
        <p className="profile-bio">🌟 Building my best self 💖</p>
      </div>

      {/* GENEL İSTATİSTİKLER */}
      <div className="section-box">
        <h3 className="section-title">Lifetime Stats</h3>
        <div className="profile-stats-grid">
          <div className="profile-stat-item">
            <span className="profile-label">Total Calories</span>
            <span className="profile-value">{totalCalories} <small>kcal</small></span>
          </div>
          <div className="profile-stat-item">
            <span className="profile-label">Avg Sleep</span>
            <span className="profile-value">{avgSleep} <small>h</small></span>
          </div>
          <div className="profile-stat-item">
            <span className="profile-label">Exercise Total</span>
            <span className="profile-value">{(totalExercise / 60).toFixed(1)} <small>h</small></span>
          </div>
          <div className="profile-stat-item">
            <span className="profile-label">Habit Success</span>
            <span className="profile-value">{habitsPercentage}%</span>
          </div>
        </div>
      </div>

      {/* AKTİVİTE LİSTELERİ */}
      <div className="profile-content-layout">
        
        {/* Recent Foods */}
        <div className="section-box">
          <h3 className="section-title">🥗 Recent Foods</h3>
          {userData.foods.length > 0 ? (
            <ul className="profile-data-list">
              {userData.foods.slice(-5).reverse().map((food) => (
                <li key={food.id} className="profile-data-item">
                  <span className="item-main">{food.name}</span>
                  <span className="item-badge">{food.calories} kcal</span>
                </li>
              ))}
            </ul>
          ) : <p className="profile-empty">No foods logged yet.</p>}
        </div>

        {/* Sleep Records */}
        <div className="section-box">
          <h3 className="section-title">😴 Sleep Records</h3>
          {userData.sleepRecords.length > 0 ? (
            <ul className="profile-data-list">
              {userData.sleepRecords.slice(-5).reverse().map((record) => (
                <li key={record.id} className="profile-data-item">
                  <div className="item-main">
                    <p className="item-title">{record.date}</p>
                    <p className="item-sub">{record.sleepTime} - {record.wakeTime}</p>
                  </div>
                  <span className="item-badge">{record.hours}h</span>
                </li>
              ))}
            </ul>
          ) : <p className="profile-empty">No sleep records yet.</p>}
        </div>

        {/* Exercise Logs */}
        <div className="section-box">
          <h3 className="section-title">🏃‍♀️ Exercise Logs</h3>
          {userData.exerciseRecords.length > 0 ? (
            <ul className="profile-data-list">
              {userData.exerciseRecords.slice(-5).reverse().map((record) => (
                <li key={record.id} className="profile-data-item">
                   <div className="item-main">
                    <p className="item-title">{record.type}</p>
                    <p className="item-sub">{record.date}</p>
                  </div>
                  <span className="item-badge">{record.duration} min</span>
                </li>
              ))}
            </ul>
          ) : <p className="profile-empty">No exercise records yet.</p>}
        </div>

        {/* Daily Habits */}
        <div className="section-box">
          <h3 className="section-title">✅ Daily Habits</h3>
          {userData.habits.length > 0 ? (
            <ul className="profile-habit-list">
              {userData.habits.map((habit) => (
                <li key={habit.id} className={`profile-habit-item ${habit.done ? 'is-done' : ''}`}>
                  <div className="habit-check">{habit.done ? '✓' : ''}</div>
                  <span>{habit.text}</span>
                </li>
              ))}
            </ul>
          ) : <p className="profile-empty">No habits yet.</p>}
        </div>

      </div>
    </div>
  );
}