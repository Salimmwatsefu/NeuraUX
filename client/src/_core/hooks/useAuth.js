import { useState, useEffect } from "react";

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const fetchCurrentUser = async () => {
  try {
    const response = await fetch("/api/auth/me", {
      credentials: "include", // ensures cookies are sent
    });

    // Log the raw response
    console.log("Response status:", response.status);
    console.log("Response headers:", response.headers);

    const data = await response.json();

    // Log the data returned from /me
    console.log("Data fetched from /api/auth/me:", data);

    if (response.ok) {
      setUser(data);
    } else {
      setUser(null);
      setError(data.error || "Failed to fetch user");
    }
  } catch (err) {
    console.error("Error fetching user:", err);
    setUser(null);
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      window.location.href = "/";
    } catch (err) {
      console.error("Error logging out:", err);
    }
  };

  return {
    user,
    loading,
    error,
    isAuthenticated: !!user,
    logout,
    refetch: fetchCurrentUser,
  };
}
