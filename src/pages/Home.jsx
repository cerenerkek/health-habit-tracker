import { useMemo } from "react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header"; // Navbar
import {
  CaloriesIcon,
  SleepIcon,
  ExerciseIcon,
  PeriodIcon,
  HabitsIcon,
} from "../components/icons/Icons";
import "./Home.css"; // Home'a özel stiller

// --- Küçük Bileşenler (Dosya içinde) ---
const OverviewItem = ({ title, value, unit }) => (
  <div className="overview-item">
    <span className="overview-label">{title}</span>
    <div className="overview-data">
      <span className="overview-val">{value}</span>
      <span className="overview-unit">{unit}</span>
    </div>
  </div>
);

const QuickAccessItem = ({ icon, title, link }) => (
  <Link to={link} className="quick-item">
    <div className="quick-icon">{icon}</div>
    <span className="quick-text">{title}</span>
  </Link>
);

export default function Home() {
  // --- VERİ HESAPLAMA ---
  const { sleepData, exerciseData } = useMemo(() => {
    const sleepRecords = JSON.parse(
      localStorage.getItem("sleepRecords") || "[]",
    );
    const today = new Date().toLocaleDateString();
    const todayRecord = sleepRecords.find((r) => r.date === today);
    const weeklyAvg =
      sleepRecords.length > 0
        ? (
            sleepRecords.reduce((sum, r) => sum + r.hours, 0) /
            sleepRecords.length
          ).toFixed(1)
        : 0;

    const exerciseRecords = JSON.parse(
      localStorage.getItem("exerciseRecords") || "[]",
    );
    const todayExercises = exerciseRecords.filter((r) => r.date === today);
    const dailyMinutes = todayExercises.reduce((sum, r) => sum + r.duration, 0);
    const weeklyTotal = exerciseRecords.reduce((sum, r) => sum + r.duration, 0);
    const weeklyAvgExercise =
      exerciseRecords.length > 0
        ? (weeklyTotal / exerciseRecords.length / 60).toFixed(1)
        : 0;

    return {
      sleepData: {
        daily: todayRecord ? todayRecord.hours : 0,
        weekly: weeklyAvg,
      },
      exerciseData: {
        daily: (dailyMinutes / 60).toFixed(1),
        weekly: weeklyAvgExercise,
      },
    };
  }, []);

  return (
    <div className="page-container">
      <Header /> {/* Navbar */}
      {/* 1. STANDART BAŞLIK (Health Tracker) */}
      <div className="page-header">
        <h1>Health Tracker</h1>
        <p>Your daily health overview</p>
      </div>
      {/* 2. ÖZEL "WELCOME BACK" KUTUSU (Sadece Home'da) */}
      <div className="home-hero-box">
        <h2>Welcome Back </h2>
        <p>Ready to crush your goals today?</p>
      </div>
      {/* 3. DAILY OVERVIEW (Beyaz Kutu) */}
      <div className="section-box">
        <h3 className="section-title">Daily Overview</h3>
        <div className="overview-grid">
          <OverviewItem title="Sleep Today" value={sleepData.daily} unit="h" />
          <OverviewItem title="Sleep Avg" value={sleepData.weekly} unit="h" />
          <OverviewItem
            title="Exercise Today"
            value={exerciseData.daily}
            unit="h"
          />
          <OverviewItem
            title="Exercise Avg"
            value={exerciseData.weekly}
            unit="h"
          />
        </div>
      </div>
      {/* 4. QUICK ACCESS (Beyaz Kutu) */}
      <div className="section-box">
        <h3 className="section-title">Quick Access</h3>
        <div className="quick-grid">
          <QuickAccessItem
            icon={<CaloriesIcon />}
            title="Calories"
            link="/calories"
          />
          <QuickAccessItem icon={<SleepIcon />} title="Sleep" link="/sleep" />
          <QuickAccessItem
            icon={<ExerciseIcon />}
            title="Exercise"
            link="/exercise"
          />
          <QuickAccessItem
            icon={<PeriodIcon />}
            title="Period"
            link="/period"
          />
          <QuickAccessItem
            icon={<HabitsIcon />}
            title="Habits"
            link="/habits"
          />
        </div>
      </div>
    </div>
  );
}
