import { useState } from "react";
// CSS importu YOK! (index.css'ten alıyor)

export default function FoodForm({ onAdd }) {
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !calories) return;

    onAdd({
      id: Date.now(),
      name,
      calories: Number(calories),
    });

    setName("");
    setCalories("");
  };

  return (
    // form-inline sınıfı index.css'ten geliyor
    <form onSubmit={handleSubmit} className="form-inline">
      <input
        placeholder="Food name (e.g. Apple)"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="input-field"
        style={{flex: 2}}
      />

      <input
        type="number"
        placeholder="Kcal"
        value={calories}
        onChange={(e) => setCalories(e.target.value)}
        className="input-field"
        style={{flex: 1}}
      />

      <button type="submit" className="submit-btn">Add</button>
    </form>
  );
}