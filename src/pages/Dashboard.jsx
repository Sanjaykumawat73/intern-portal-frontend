import DashboardCard from "../components/DashboardCard.jsx";
import RewardsSection from "../components/RewardsSection.jsx";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 30, fontFamily: "sans-serif" }}>
      <h1>Intern Dashboard</h1>
      <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
        <DashboardCard />
        <RewardsSection />
      </div>
      <div style={{ marginTop: 30 }}>
        <button onClick={() => navigate("/leaderboard")}>
          View Leaderboard
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
