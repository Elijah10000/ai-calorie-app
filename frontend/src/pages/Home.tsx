import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { postCalories } from "../services/api";
import * as React from "react";

export default function Home() {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [result, setResult] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await postCalories(input);
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  
  return (
    <div className="container">
      <div className="card">
        <h1>🍽️ CalorieIQ</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="e.g. 2 eggs on toast with butter"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Analyzing..." : "Check Calories"}
          </button>
        </form>

        <button className="secondary" onClick={handleLogout}>
          Sign Out
        </button>

        {error && <p className="error">{error}</p>}

        {result && (
          <div className="result">
            <h3>{result.meal}</h3>
            <p>
              Total Calories:{" "}
              <strong>{result.totalCalories} kcal</strong>
            </p>
            <ul>
              {result.breakdown.map((item: any, i: number) => (
                <li key={i}>
                  <span>{item.ingredient}</span>
                  <span>{item.calories} kcal</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}