import { useState } from "react";
import { Link, useNavigate } from "react-router";
import "../style/form.scss";
import PhonePreview from "../components/PhonePreview";
import { useAuth } from "../hooks/useAuth";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { loading, handleRegister } = useAuth();
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await handleRegister(username, email, password);
      navigate("/");
    } catch (err) {
        setError(err.response?.data?.message ?? "Server not reachable.")
    }
  };
  if (loading) {
    return (
      <main className="auth-page auth-loading">
        <h1>Loading.....</h1>
      </main>
    );
  }

  return (
    <>
      <main className="auth-page">
        <PhonePreview />
        <div className="form-container">
          <h1>Register</h1>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {error && <p className="error" role="alert">{error}</p>}
            <button type="submit">Register</button>
            <p>
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </form>
        </div>
      </main>
    </>
  );
};

export default Register;
