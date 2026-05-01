import { useState } from "react";
import { signupUser, loginUser } from "../services/api";

function AuthBox({ setUser }) {
  const [mode, setMode] = useState("login");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    location: ""
  });
  const [authMessage, setAuthMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isSignup = mode === "signup";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAuthMessage("");

    const result = isSignup
      ? await signupUser(formData)
      : await loginUser({
          email: formData.email,
          password: formData.password
        });

    setLoading(false);

    if (result.success) {
      localStorage.setItem("ohomanUser", JSON.stringify(result.data));
      setUser(result.data);
      return;
    }

    setAuthMessage(result.message || "Something went wrong");
  };

  return (
    <div className="auth-card">
      <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>
      <p className="auth-subtitle">
        {isSignup
          ? "Register to start booking nearby services."
          : "Login to continue your booking."}
      </p>

      <form onSubmit={handleAuth}>
        {isSignup && (
          <>
            <div className="input-group">
              <label>Full Name</label>
              <input
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Location</label>
              <input
                name="location"
                placeholder="Example: Chennai"
                value={formData.location}
                onChange={handleChange}
              />
            </div>
          </>
        )}

        <div className="input-group">
          <label>Email Address</label>
          <input
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

       <div className="input-group password-group">
  <label>Password</label>

  <div className="password-wrapper">
    <input
      name="password"
      type={showPassword ? "text" : "password"}
      placeholder="Enter password"
      value={formData.password}
      onChange={handleChange}
    />

    <span
      className="toggle-eye"
      onClick={() => setShowPassword(!showPassword)}
    >
      {showPassword ? "🙈" : "👁️"}
    </span>
  </div>
</div>

        <button className="auth-btn" type="submit" disabled={loading}>
          {loading ? "Please wait..." : isSignup ? "Create Account" : "Login"}
        </button>
      </form>

      {authMessage && <p className="auth-error">{authMessage}</p>}

      <p className="auth-switch">
        {isSignup ? "Already have an account?" : "New to OhoMAN?"}{" "}
        <span onClick={() => setMode(isSignup ? "login" : "signup")}>
          {isSignup ? "Login" : "Create account"}
        </span>
      </p>
    </div>
  );
}

export default AuthBox;