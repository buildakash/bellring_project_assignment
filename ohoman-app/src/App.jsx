import { useEffect, useState } from "react";
import AuthPage from "./pages/AuthPage";
import HomePage from "./pages/HomePage";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("ohomanUser");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  return user ? (
    <HomePage user={user} />
  ) : (
    <AuthPage setUser={setUser} />
  );
}

export default App;