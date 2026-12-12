
import FavoriteButton from "./FavoriteButton";

function Card(){

    return(
        <div className="card">
            <h2 className="card-h2">Snow Collection</h2>
            <button className="card-button">Shop now</button>
            <FavoriteButton />
        </div>
    );
}

export default Card
