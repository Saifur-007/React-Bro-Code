import { useState } from "react";

export default function Greeting({ name = "friend" }) {
    const [hasGreeted, setHasGreeted] = useState(false);

    return (
        <section className="card">
            <h2 className="card-h2">Welcome, {name}!</h2>
            <p aria-live="polite">
                {hasGreeted ? "Hello to you too!" : "Glad you stopped by."}
            </p>
            <button
                type="button"
                className="card-button"
                onClick={() => setHasGreeted(previous => !previous)}
            >
                {hasGreeted ? "Reset" : "Say hello"}
            </button>
        </section>
    );
}
