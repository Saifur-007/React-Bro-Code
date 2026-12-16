import { useState } from "react";

export default function ColorPicker() {
    const [color, setColor] = useState("#3366cc");

    return (
        <section className="card">
            <h2 className="card-h2">Color Picker</h2>
            <input
                type="color"
                aria-label="Choose a color"
                value={color}
                onChange={event => setColor(event.target.value)}
            />
            <p><output><code>{color}</code></output></p>
        </section>
    );
}
