import { useState, useEffect } from "react";
import FoodForm from "../components/calories/FoodForm";
import FoodList from "../components/calories/FoodList";
// Sadece bu sayfaya özel grid ve liste ayarları için
import "./Calories.css";

export default function Calories() {
  const [foods, setFoods] = useState(() => {
    const saved = localStorage.getItem("foods");
    return saved ? JSON.parse(saved) : [];
  });

  // LocalStorage'a kaydet
  useEffect(() => {
    localStorage.setItem("foods", JSON.stringify(foods));
  }, [foods]);

  // Yeni yemek ekleme
  const addFood = (food) => {
    setFoods([...foods, food]);
  };

  // Toplam kalori hesaplama
  const totalCalories = foods.reduce((sum, f) => sum + f.calories, 0);
  const avgCalories =
    foods.length > 0 ? (totalCalories / foods.length).toFixed(0) : 0;

  return (
    // index.css'ten gelen ana kapsayıcı
    <div className="page-container">
      
      {/* 1. STANDART BAŞLIK */}
      <div className="page-header">
        <h1>Calorie Tracker</h1>
        <p>Track your daily food intake and monitor calories</p>
      </div>

      {/* 2. VERİ GİRİŞİ (Beyaz Kutu) */}
      <div className="section-box">
        <h3 className="section-title">Add Food</h3>
        {/* Form bileşenini çağırıyoruz */}
        <FoodForm onAdd={addFood} />
      </div>

      {/* 3. İSTATİSTİKLER (Beyaz Kutu) */}
      <div className="section-box">
        <h3 className="section-title">Daily Summary</h3>
        {/* Calories.css'ten gelen grid */}
        <div className="calories-stats-grid">
          <div className="calories-stat-item">
            <span className="calories-label">Total Intake</span>
            <span className="calories-value">{totalCalories} <small>kcal</small></span>
          </div>
          <div className="calories-stat-item">
            <span className="calories-label">Average / Meal</span>
            <span className="calories-value">{avgCalories} <small>kcal</small></span>
          </div>
        </div>
      </div>

      {/* 4. YEMEK LİSTESİ (Beyaz Kutu) */}
      <div className="section-box">
        <h3 className="section-title">Food Log</h3>
        {/* Liste bileşenini çağırıyoruz */}
        <FoodList foods={foods} />
      </div>

    </div>
  );
}