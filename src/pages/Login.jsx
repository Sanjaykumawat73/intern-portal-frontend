import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Dummy login: store name in localStorage
    localStorage.setItem("internName", name || "Sanjay Prajapat");
    navigate("/dashboard");
  };

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1>Intern Portal Login</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Name:{" "}
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
        </div>
        <button style={{ marginTop: 10 }} type="submit">
          Enter Dashboard
        </button>
      </form>
    </div>
  );
}

export default Login;
