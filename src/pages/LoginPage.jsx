import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("password");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fromPath = location.state?.from || "/store";

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      login({ email, password });
      navigate(fromPath, { replace: true });
    }, 400);
  };

  return (
    <div className="max-w-sm space-y-4">
      <h2 className="text-xl font-semibold">Sign in</h2>
      <p className="text-sm text-base-content/70">
        This is a mock auth flow. If your email contains{" "}
        <span className="font-mono text-primary">admin</span>, you&apos;ll sign
        in as an admin, otherwise as a normal user.
      </p>
      {location.state?.from && (
        <p className="text-[11px] text-base-content/60">
          You were redirected here from{" "}
          <span className="font-mono">{location.state.from}</span>.
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-3 text-sm">
        <div className="form-control">
          <label className="label py-1">
            <span className="label-text text-xs">Email</span>
          </label>
          <input
            type="email"
            className="input input-bordered input-sm w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </div>

        <div className="form-control">
          <label className="label py-1">
            <span className="label-text text-xs">Password</span>
          </label>
          <input
            type="password"
            className="input input-bordered input-sm w-full"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
          <span className="text-[11px] text-base-content/60 mt-1">
            Any password works here, this is just UX simulation.
          </span>
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-sm w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
