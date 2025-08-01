function RewardsSection() {
  const rewards = [
    { title: "Bronze Badge", description: "Join the portal" },
    { title: "Silver Badge", description: "Raise ₹2,000" },
    { title: "Gold Badge", description: "Raise ₹5,000" }
  ];

  return (
    <div
      style={{
        border: "1px solid #888",
        padding: 16,
        borderRadius: 8,
        width: 300,
        fontFamily: "sans-serif"
      }}
    >
      <h3>Rewards / Unlockables</h3>
      <ul>
        {rewards.map((r) => (
          <li key={r.title} style={{ marginBottom: 8 }}>
            <strong>{r.title}:</strong> {r.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RewardsSection;
