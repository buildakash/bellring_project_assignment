import AuthBox from "../components/AuthBox";

function AuthPage({ setUser }) {
  return (
    <div className="auth-page">
      <div className="auth-left">
        <span className="auth-badge">OhoMAN</span>
        <h1>Book trusted local service providers near you</h1>
        <p>
          Find electricians, plumbers, cleaners and more with rating, distance,
          availability and instant booking.
        </p>

        <div className="auth-points">
          <p>✓ Trusted local providers</p>
          <p>✓ Sort by rating and distance</p>
          <p>✓ Quick booking confirmation</p>
        </div>
      </div>

      <div className="auth-right">
        <AuthBox setUser={setUser} />
      </div>
    </div>
  );
}

export default AuthPage;