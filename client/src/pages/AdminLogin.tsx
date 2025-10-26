import React, { useState } from "react";
import AdminDashboard from "./AdminDashboard";

const AdminLogin: React.FC = () => {
  const admins = [
    { username: "admin", password: "admin123" },
    { username: "principal", password: "pass123" },
  ];

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const admin = admins.find(
      (a) => a.username === form.username && a.password === form.password
    );
    if (admin) {
      setIsLoggedIn(true);
      setUsername(form.username);
    } else {
      setError("Invalid credentials");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setForm({ username: "", password: "" });
  };

  if (isLoggedIn) {
    return <AdminDashboard username={username} onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 shadow-md rounded-xl w-96"
      >
        <h2 className="text-2xl font-bold text-center mb-4 text-green-800">
          Admin Login
        </h2>
        <input
          type="text"
          placeholder="Username"
          name="username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3"
          required
        />
        <input
          type="password"
          placeholder="Password"
          name="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3"
          required
        />
        {error && <p className="text-red-500 text-center">{error}</p>}
        <button
          type="submit"
          className="w-full bg-green-800 text-yellow-100 py-2 rounded-lg font-semibold hover:bg-green-700"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
