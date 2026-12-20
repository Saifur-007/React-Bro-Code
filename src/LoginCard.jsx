import { useState } from "react";
import UserGreeting from "./UserGreeting";

export default function LoginCard({ userName = "Guest" }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <section className="login-card">
      <UserGreeting isLoggedIn={isLoggedIn} userName={userName} />
      <button type="button" onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Log out" : `Log in as ${userName}`}
        <span aria-hidden="true">{isLoggedIn ? "←" : "→"}</span>
      </button>
    </section>
  );
}
Í;
