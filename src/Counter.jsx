import { useState } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);

    return (
        <section className="card">
            <h2 className="card-h2">Counter</h2>
            <p aria-live="polite">Count: {count}</p>
            <button
                type="button"
                className="card-button"
                onClick={() => setCount(previous => previous + 1)}
            >
                Add one
            </button>
        </section>
    );
}
