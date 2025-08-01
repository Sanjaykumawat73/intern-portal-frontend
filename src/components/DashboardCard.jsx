import { useEffect, useState } from "react";

function DashboardCard() {
  const [data, setData] = useState({
    name: "Loading...",
    referralCode: "---",
    donations: 0
  });

  useEffect(() => {
    fetch(import.meta.env.VITE_API_BASE + "/intern")
      .then((res) => res.json())
      .then((d) => setData(d))
      .catch(() => {
        // fallback to localStorage
        const stored = localStorage.getItem("internName") || "Sanjay Prajapat";
        setData({
          name: stored,
          referralCode: "sanjay2025",
          donations: 4500
        });
      });
  }, []);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: 16,
        borderRadius: 8,
        width: 300,
        marginBottom: 20,
        fontFamily: "sans-serif"
      }}
    >
      <h2>Welcome, {data.name}</h2>
      <p>
        <strong>Referral Code:</strong> {data.referralCode}
      </p>
      <p>
        <strong>Total Donations Raised:</strong> ₹{data.donations}
      </p>
    </div>
  );
}

export default DashboardCard;
