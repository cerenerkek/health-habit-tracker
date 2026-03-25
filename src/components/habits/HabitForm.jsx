import { useState } from "react";

export default function HabitForm({ onAdd }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="form-inline">
      <input
        type="text"
        className="input-field"
        placeholder="What habit do you want to build?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{flex: 1}}
      />
      <button type="submit" className="submit-btn">Add Habit</button>
    </form>
  );
}