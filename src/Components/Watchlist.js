import React from "react";
import "../Style.css";
import MovieCard from "./MovieCard";

export default function Watchlist({
  movies,
  watchList,
  toggleWatchList,
  isWatchListed,
}) {
  return (
    <div>
      <div className="watchlist">
        {watchList.map((id) => {
          const movie = movies.find((movie) => id === movie.id);
          return (
            <MovieCard
              key={movie.id}
              movie={movie}
              isWatchListed={true}
              toggleWatchList={toggleWatchList}
            ></MovieCard>
          );
        })}
      </div>
    </div>
  );
}
