import React from "react";
import "../Style.css";

export default function MovieCard({ movie, isWatchListed, toggleWatchList }) {
  const toUpperCase = (genre) => {
    return genre.charAt(0).toUpperCase() + genre.slice(1);
  };
  const handleError = (e) => {
    e.target.src = "images/default.jpg";
  };
  const getMovieCardRating = (rating) => {
    if (rating > 8) {
      return "goodRating";
    }
    if (rating >= 5 && rating < 8) {
      return "avgRating";
    }

    return "poorRating";
  };

  return (
    <div>
      <div key={movie.id} className="movieCard">
        <img
          src={`images/${movie.image}`}
          alt={movie.title}
          onError={handleError}
        ></img>
        <div className="movieCardInfo">
          <h3 className="movieCardTitle">{movie.title}</h3>
          <div>
            <span className="movieCardGenre">{toUpperCase(movie.genre)}</span>
            <span
              className={`movieCardRating ${getMovieCardRating(movie.rating)}`}
            >
              {movie.rating}
            </span>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={isWatchListed}
              onChange={() => toggleWatchList(movie.id)}
            ></input>

            <span className="slider">
              <span className="slider-label">
                {isWatchListed ? "Already in Watch List" : "Add to Watchlist"}
              </span>
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}
