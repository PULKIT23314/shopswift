import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    // Mock auth: any email/password works
    login({
      id: `user_${Date.now()}`,
      name: email.split("@")[0],
      email,
    });
    navigate("/");
  }

  return (
    <div
      className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-10 bg-muted/20"
      data-ocid="login.page"
    >
      <div className="w-full max-w-md bg-card border border-border rounded-xl p-8 shadow-card">
        <h1 className="text-2xl font-bold text-foreground mb-1">Sign In</h1>
        <p className="text-sm text-muted-foreground mb-6">
          Welcome back to{" "}
          <span className="font-semibold text-primary">ShopSwift</span>
        </p>

        {error && (
          <div
            className="mb-4 p-3 bg-destructive/10 text-destructive text-sm rounded-md"
            data-ocid="login.error_state"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-foreground mb-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              data-ocid="login.email_input"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-foreground mb-1"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              data-ocid="login.password_input"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 bg-primary text-primary-foreground rounded-md font-semibold hover:opacity-90 transition-smooth"
            data-ocid="login.submit_button"
          >
            Sign In
          </button>
        </form>

        <p className="text-sm text-muted-foreground mt-4 text-center">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-primary hover:underline font-medium"
            data-ocid="login.register_link"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
