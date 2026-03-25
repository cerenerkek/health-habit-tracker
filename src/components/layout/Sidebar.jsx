import { Link } from "react-router-dom";
import "./Sidebar.css";
import { HomeIcon, UserIcon, CaloriesIcon, SleepIcon, ExerciseIcon, PeriodIcon, HabitsIcon } from "../icons/Icons";

export default function Sidebar({ open = true }) {
  return (
    <aside className={`app-sidebar ${open ? "open" : "collapsed"}`}>
      <div className="sidebar-top">
        <div className="sidebar-brand">Health Tracker</div>
      </div>
      <nav className="sidebar-nav">
        <Link to="/" className="sidebar-link"><HomeIcon /> <span>Home</span></Link>
        <Link to="/profile" className="sidebar-link"><UserIcon /> <span>Profile</span></Link>
        <Link to="/habits" className="sidebar-link"><HabitsIcon /> <span>Habits</span></Link>
        <Link to="/sleep" className="sidebar-link"><SleepIcon /> <span>Sleep</span></Link>
        <Link to="/exercise" className="sidebar-link"><ExerciseIcon /> <span>Exercise</span></Link>
        <Link to="/calories" className="sidebar-link"><CaloriesIcon /> <span>Calories</span></Link>
        <Link to="/period" className="sidebar-link"><PeriodIcon /> <span>Period</span></Link>
      </nav>
    </aside>
  );
}
