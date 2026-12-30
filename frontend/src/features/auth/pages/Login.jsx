import { useState } from "react";
import { Link, useNavigate } from "react-router";
import "../style/form.scss";
import PhonePreview from "../components/PhonePreview";
import { useAuth } from "../hooks/useAuth";

const Login = () => {
  const [error, setError] = useState("");

  const { loading, handleLogin } = useAuth();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await handleLogin(identifier, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message ?? "Server not reachable.");
    }
  };

  if (loading) {
    return (
      <main className="auth-page auth-loading">
        <h1>Loading....</h1>
      </main>
    );
  }

  return (
    <>
      <main className="auth-page">
        <PhonePreview />
        <div className="form-container">
          <h1>Login</h1>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="identifier"
              placeholder="Username or email"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {error && <p className="error" role="alert">{error}</p>}
            <button type="submit">Log in</button>
            <p>
              Don't have an account? <Link to="/register">Register</Link>
            </p>
          </form>
        </div>
      </main>
    </>
  );
};

export default Login;
