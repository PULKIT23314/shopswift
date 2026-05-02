import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!name || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    register({ id: `user_${Date.now()}`, name, email });
    navigate("/");
  }

  return (
    <div
      className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-10 bg-muted/20"
      data-ocid="register.page"
    >
      <div className="w-full max-w-md bg-card border border-border rounded-xl p-8 shadow-card">
        <h1 className="text-2xl font-bold text-foreground mb-1">
          Create Account
        </h1>
        <p className="text-sm text-muted-foreground mb-6">
          Join <span className="font-semibold text-primary">ShopSwift</span>{" "}
          today
        </p>

        {error && (
          <div
            className="mb-4 p-3 bg-destructive/10 text-destructive text-sm rounded-md"
            data-ocid="register.error_state"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-foreground mb-1"
            >
              Full Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              data-ocid="register.name_input"
            />
          </div>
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
              data-ocid="register.email_input"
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
              placeholder="Min 6 characters"
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              data-ocid="register.password_input"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 bg-primary text-primary-foreground rounded-md font-semibold hover:opacity-90 transition-smooth"
            data-ocid="register.submit_button"
          >
            Create Account
          </button>
        </form>

        <p className="text-sm text-muted-foreground mt-4 text-center">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-primary hover:underline font-medium"
            data-ocid="register.login_link"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
