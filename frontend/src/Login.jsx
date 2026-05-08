// ======================= Login.jsx =======================
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "./api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please fill all fields");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const res = await api.post("/login", {
        email,
        password,
      });

      const { token, message } = res.data;

      if (!token) {
        setMessage("Token not received");
        return;
      }

      localStorage.setItem("token", token);

      setMessage(message);

      navigate("/dashboard");

    } catch (err) {
      setMessage(
        err.response?.data?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p>{message}</p>

      <Link to="/signup">Create account</Link>
    </div>
  );
}

export default Login;