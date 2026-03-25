import { useState, useEffect } from "react";
// Özel stiller (Grid ve Liste için)
import "./Period.css";

export default function Period() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [records, setRecords] = useState(() => {
    const saved = localStorage.getItem("periodRecords");
    return saved ? JSON.parse(saved) : [];
  });

  // LocalStorage'a kaydet
  useEffect(() => {
    localStorage.setItem("periodRecords", JSON.stringify(records));
  }, [records]);

  const addPeriod = () => {
    if (!startDate || !endDate) return;

    const start = new Date(startDate);
    const end = new Date(endDate);
    const duration = Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;

    setRecords([
      ...records,
      { 
        id: Date.now(), 
        startDate,
        endDate,
        duration
      }
    ]);
    setStartDate("");
    setEndDate("");
  };

  // TAHMİN MANTIĞI
  const getNextPeriodDate = () => {
    if (records.length === 0) return null;

    const sortedRecords = [...records].sort((a, b) => 
      new Date(b.startDate) - new Date(a.startDate)
    );
    const lastRecord = sortedRecords[0];
    const lastStartDate = new Date(lastRecord.startDate);

    let cycleLength = 28; // Varsayılan döngü
    if (sortedRecords.length >= 2) {
      const prevStartDate = new Date(sortedRecords[1].startDate);
      cycleLength = Math.floor((lastStartDate - prevStartDate) / (1000 * 60 * 60 * 24));
    }

    const nextDate = new Date(lastStartDate);
    nextDate.setDate(nextDate.getDate() + cycleLength);
    return nextDate;
  };

  const nextPeriodDate = getNextPeriodDate();

  // DÖNGÜ GÜNÜ HESABI
  const getTodaysCycleDay = () => {
    if (records.length === 0) return null;

    const sortedRecords = [...records].sort((a, b) => 
      new Date(b.startDate) - new Date(a.startDate)
    );
    const lastRecord = sortedRecords[0];
    const lastStartDate = new Date(lastRecord.startDate);
    const today = new Date();

    const daysPassed = Math.floor((today - lastStartDate) / (1000 * 60 * 60 * 24));
    
    let cycleLength = 28;
    if (sortedRecords.length >= 2) {
      const prevStartDate = new Date(sortedRecords[1].startDate);
      cycleLength = Math.floor((lastStartDate - prevStartDate) / (1000 * 60 * 60 * 24));
    }

    const cycleDay = (daysPassed % cycleLength) + 1;
    return cycleDay > 0 ? cycleDay : null;
  };

  const todaysCycleDay = getTodaysCycleDay();

  return (
    // index.css'ten gelen ana kapsayıcı
    <div className="page-container">
      
      {/* 1. STANDART BAŞLIK */}
      <div className="page-header">
        <h1>Period Tracker</h1>
        <p>Track your menstrual cycle and predict upcoming dates</p>
      </div>

      {/* 2. VERİ GİRİŞİ (Beyaz Kutu) */}
      <div className="section-box">
        <h3 className="section-title">Log Cycle</h3>
        {/* index.css'ten gelen form yapısı */}
        <div className="form-inline">
          <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
             <span style={{fontSize: '12px', color: '#888', marginBottom: '4px'}}>Start Date</span>
             <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="input-field"
             />
          </div>
          
          <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
             <span style={{fontSize: '12px', color: '#888', marginBottom: '4px'}}>End Date</span>
             <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="input-field"
             />
          </div>

          <button onClick={addPeriod} className="submit-btn" style={{marginTop: '18px'}}>Add Log</button>
        </div>
      </div>

      {/* 3. İSTATİSTİKLER (Beyaz Kutu) */}
      <div className="section-box">
        <h3 className="section-title">Overview</h3>
        {/* Period.css'ten gelen grid */}
        <div className="period-stats-grid">
          <div className="period-stat-item">
            <span className="period-label">Next Period</span>
            <span className="period-value">
              {nextPeriodDate ? nextPeriodDate.toLocaleDateString() : "—"}
            </span>
          </div>

          <div className="period-stat-item">
            <span className="period-label">Current Cycle Day</span>
            <span className="period-value">
              Day {todaysCycleDay ? todaysCycleDay : "—"}
            </span>
          </div>
        </div>
      </div>

      {/* 4. GEÇMİŞ LİSTESİ (Beyaz Kutu) */}
      <div className="section-box">
        <h3 className="section-title">Cycle History</h3>
        {records.length > 0 ? (
          <ul className="period-list">
            {[...records].sort((a, b) => new Date(b.startDate) - new Date(a.startDate)).map((record) => (
              <li key={record.id} className="period-item">
                <div className="period-info">
                  <span className="period-dates-text">
                    {new Date(record.startDate).toLocaleDateString()} - {new Date(record.endDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="period-badge">
                  {record.duration} days
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{textAlign: 'center', color: '#999', padding: '10px'}}>No cycles logged yet. </p>
        )}
      </div>

    </div>
  );
}