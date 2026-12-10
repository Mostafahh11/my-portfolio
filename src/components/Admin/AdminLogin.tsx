"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { loginAdminAction } from "@/app/actions/portfolio-actions";
import "./Admin.css";

export const AdminLogin = () => {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    const result = await loginAdminAction(password);
    setLoading(false);

    if (!result.ok) {
      setError(result.error ?? "Login failed.");
      return;
    }

    router.refresh();
  };

  return (
    <div className="page-shell admin-login-wrap">
      <form onSubmit={handleSubmit} className="admin-login-card cosmic-card">
        <span className="admin-eyebrow">Portfolio Control Center</span>
        <h1 className="admin-login-title">Dashboard Sign In</h1>
        <p className="admin-login-desc">
          Enter your admin password to manage projects, skills, profile info,
          resume tracks, and contact messages without touching code.
        </p>

        <label className="admin-field">
          <span>Admin Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password..."
            autoFocus
            required
          />
        </label>

        {error && (
          <p className="admin-alert admin-alert--error" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="gradient-btn admin-login-btn"
        >
          {loading ? "Signing in..." : "Unlock Dashboard"}
        </button>
      </form>
    </div>
  );
};
