const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

export async function postCalories(input: string) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}/calories`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ input }),
  });

  if (res.status === 401) {
    throw new Error("Unauthorized — Please log in again");
  }

  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }

  return res.json();
}
