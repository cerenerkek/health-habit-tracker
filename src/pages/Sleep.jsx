import { useState, useEffect } from "react";
// CSS dosyasını çağırıyoruz (sadece özel liste ve grid ayarları için)
import "./Sleep.css";

export default function Sleep() {
  const [sleepTime, setSleepTime] = useState("");
  const [wakeTime, setWakeTime] = useState("");
  const [records, setRecords] = useState(() => {
    const saved = localStorage.getItem("sleepRecords");
    return saved ? JSON.parse(saved) : [];
  });

  // LocalStorage'a kaydet
  useEffect(() => {
    localStorage.setItem("sleepRecords", JSON.stringify(records));
  }, [records]);

  const addSleep = () => {
    if (!sleepTime || !wakeTime) return;

    const sleep = new Date(`2000-01-01 ${sleepTime}`);
    const wake = new Date(`2000-01-02 ${wakeTime}`);
    
    let hours = (wake - sleep) / (1000 * 60 * 60);
    if (hours < 0) hours += 24;

    setRecords([
      ...records,
      { 
        id: Date.now(), 
        date: new Date().toLocaleDateString(),
        sleepTime,
        wakeTime,
        hours: parseFloat(hours.toFixed(1))
      }
    ]);
    setSleepTime("");
    setWakeTime("");
  };

  // İstatistik Hesaplamaları
  const today = new Date().toLocaleDateString();
  const todayRecord = records.find(r => r.date === today);
  const dailyHours = todayRecord ? todayRecord.hours : 0;

  const weeklyAvg = records.length > 0
    ? (records.reduce((sum, r) => sum + r.hours, 0) / records.length).toFixed(1)
    : 0;

  return (
    // index.css'ten gelen ana kapsayıcı
    <div className="page-container">
      
      {/* 1. STANDART BAŞLIK (Welcome Back YOK) */}
      <div className="page-header">
        <h1>Sleep Tracker</h1>
        <p>Monitor your sleep patterns and wake times</p>
      </div>

      {/* 2. VERİ GİRİŞİ (Beyaz Kutu İçinde) */}
      <div className="section-box">
        <h3 className="section-title">Add Sleep Log</h3>
        {/* index.css'ten gelen form yapısı */}
        <div className="form-inline">
          <input
            type="time"
            value={sleepTime}
            onChange={(e) => setSleepTime(e.target.value)}
            className="input-field"
          />
          <span style={{color: '#aaa', fontWeight: 'bold'}}>-</span>
          <input
            type="time"
            value={wakeTime}
            onChange={(e) => setWakeTime(e.target.value)}
            className="input-field"
          />
          <button onClick={addSleep} className="submit-btn">Add Log</button>
        </div>
      </div>

      {/* 3. İSTATİSTİKLER (Beyaz Kutu İçinde) */}
      <div className="section-box">
        <h3 className="section-title">Overview</h3>
        {/* Sleep.css'ten gelen özel ızgara */}
        <div className="sleep-stats-grid">
          <div className="sleep-stat-item">
            <span className="sleep-label">Sleep Today</span>
            <span className="sleep-value">{dailyHours} <small>h</small></span>
          </div>
          <div className="sleep-stat-item">
            <span className="sleep-label">Weekly Average</span>
            <span className="sleep-value">{weeklyAvg} <small>h</small></span>
          </div>
        </div>
      </div>

      {/* 4. GEÇMİŞ LİSTESİ (Beyaz Kutu İçinde) */}
      <div className="section-box">
        <h3 className="section-title">Sleep History</h3>
        {records.length > 0 ? (
          <ul className="sleep-list">
            {[...records].reverse().map((r) => (
              <li key={r.id} className="sleep-item">
                <div className="sleep-info">
                  <span className="sleep-date">{r.date}</span>
                  <span className="sleep-times">{r.sleepTime} - {r.wakeTime}</span>
                </div>
                <div className="sleep-badge">
                  {r.hours} hrs
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{textAlign: 'center', color: '#999', padding: '10px'}}>No sleep records yet.</p>
        )}
      </div>

    </div>
  );
}