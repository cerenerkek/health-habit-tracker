import { useState, useEffect } from "react";
import HabitForm from "../components/habits/HabitForm";
import HabitList from "../components/habits/HabitList";
import ProgressChart from "../components/habits/ProgressChart"; 
import "./Habits.css";

export default function Habits() {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem("habits");
    return saved ? JSON.parse(saved) : [];
  });

  // LocalStorage'a kaydet
  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const addHabit = (text) => {
    setHabits([...habits, { id: Date.now(), text, done: false }]);
  };

  const toggleHabit = (id) => {
    setHabits(habits.map((h) => (h.id === id ? { ...h, done: !h.done } : h)));
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter((h) => h.id !== id));
  };

  // İstatistikler
  const completedCount = habits.filter(h => h.done).length;
  const totalCount = habits.length;
  // Eğer hiç alışkanlık yoksa yüzde 0 olsun, yoksa hesaplasın
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    // index.css'ten gelen ana kapsayıcı
    <div className="page-container">
      
      {/* 1. STANDART BAŞLIK */}
      <div className="page-header">
        <h1>Daily Habits</h1>
        <p>Build better routines, one day at a time</p>
      </div>

      {/* 2. VERİ GİRİŞİ (Beyaz Kutu) */}
      <div className="section-box">
        <h3 className="section-title">Add New Habit</h3>
        <HabitForm onAdd={addHabit} />
      </div>

      {/* 3. İSTATİSTİKLER VE BAŞARI HALKASI (Beyaz Kutu) */}
      <div className="section-box">
        <h3 className="section-title">Today's Progress</h3>
        
        {/* Metin İstatistikleri (Grid) */}
        <div className="habits-stats-grid">
          <div className="habits-stat-item">
            <span className="habits-label">Completed</span>
            <span className="habits-value">{completedCount} <small>/ {totalCount}</small></span>
          </div>
          <div className="habits-stat-item">
            <span className="habits-label">Success Rate</span>
            <span className="habits-value">{progress}%</span>
          </div>
        </div>

        {/* DONUT CHART (Halka Grafik - Ortalanmış) */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '24px' }}>
            <ProgressChart percentage={progress} />
        </div>
      </div>

      {/* 4. LİSTE (Beyaz Kutu) */}
      <div className="section-box">
        <h3 className="section-title">Your Checklist</h3>
        <HabitList 
          habits={habits} 
          onToggle={toggleHabit} 
          onDelete={deleteHabit} 
        />
      </div>

    </div>
  );
}