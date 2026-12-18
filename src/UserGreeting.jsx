export default function UserGreeting({
  isLoggedIn = false,
  userName = "Guest",
}) {
  return (
    <h2 aria-live="polite">
      {isLoggedIn ? `Welcome, ${userName}!` : "Please log in to continue"}
    </h2>
  );
}
