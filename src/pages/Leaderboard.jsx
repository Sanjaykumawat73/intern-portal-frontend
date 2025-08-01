import { useEffect, useState } from "react";

function Leaderboard() {
  const [list, setList] = useState([]);

  useEffect(() => {
    fetch(import.meta.env.VITE_API_BASE + "/leaderboard")
      .then((res) => res.json())
      .then((d) => setList(d))
      .catch(() => {
        setList([
          { name: "Sanjay Prajapat", donations: 4500 },
          { name: "Anjali Mehta", donations: 3200 },
          { name: "Raj Singh", donations: 2800 }
        ]);
      });
  }, []);

  return (
    <div style={{ padding: 30, fontFamily: "sans-serif" }}>
      <h1>Leaderboard</h1>
      <table
        style={{
          borderCollapse: "collapse",
          minWidth: 400,
          marginTop: 10
        }}
      >
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Rank</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Name</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>
              Donations
            </th>
          </tr>
        </thead>
        <tbody>
          {list
            .sort((a, b) => b.donations - a.donations)
            .map((p, i) => (
              <tr key={p.name}>
                <td style={{ border: "1px solid #ccc", padding: 8 }}>
                  {i + 1}
                </td>
                <td style={{ border: "1px solid #ccc", padding: 8 }}>
                  {p.name}
                </td>
                <td style={{ border: "1px solid #ccc", padding: 8 }}>
                  ₹{p.donations}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default Leaderboard;
