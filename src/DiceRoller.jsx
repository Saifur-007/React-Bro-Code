import { useState } from "react";

export default function DiceRoller() {
    const [roll, setRoll] = useState(null);

    function rollDice() {
        setRoll(Math.floor(Math.random() * 6) + 1);
    }

    return (
        <section className="card">
            <h2 className="card-h2">Dice Roller</h2>
            <p aria-live="polite">
                {roll === null ? "Ready to roll?" : `You rolled a ${roll}!`}
            </p>
            <button type="button" className="card-button" onClick={rollDice}>
                Roll dice
            </button>
        </section>
    );
}
