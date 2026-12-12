import { useState } from "react";

export default function FavoriteButton() {
    const [isFavorite, setIsFavorite] = useState(false);

    return (
        <button
            type="button"
            className="card-button favorite-button"
            aria-pressed={isFavorite}
            onClick={() => setIsFavorite(previous => !previous)}
        >
            <span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span> Favorite
        </button>
    );
}
