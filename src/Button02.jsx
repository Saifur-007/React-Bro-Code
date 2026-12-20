export default function Button02() {
  const handleClick = (e) => {
    if (e.target.textContent === "Click me 😁") {
      e.target.textContent = "OUCH 🤕";
    } else {
      e.target.textContent = "Click me 😁";
    }
  };

  return <button onClick={handleClick}>Click me 😁</button>;
}
