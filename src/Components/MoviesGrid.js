import React from "react";
import { useState, useEffect } from "react";
import "../Style.css";

import MovieCard from "./MovieCard";

const MoviesGrid = ({ movies, watchList, toggleWatchList }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchGenre, setGenre] = useState("All Genre");
  const [searchRating, setRating] = useState("All");
  const [updateGenreList, setGenreList] = useState("");

  useEffect(() => {
    if (movies && movies.length > 0) {
      const allGenres = movies.map((movie) => movie.genre);
      const movieTypes = [...new Set(allGenres.flat())];
      const listGenre = ["All Genre", ...movieTypes];
      setGenreList(listGenre);
    }
  }, [movies]);

  const handleSearchTerm = (e) => {
    setSearchTerm(e.target.value);
  };
  const handleSearchGenre = (e) => {
    setGenre(e.target.value);
  };
  const handleSearchRating = (e) => {
    setRating(e.target.value);
  };
  const matchTitle = (movie, searchTerm) => {
    return movie.title.toLowerCase().includes(searchTerm.toLowerCase());
  };
  const matchGenre = (movie, searchGenre) => {
    return (
      searchGenre === "All Genre" ||
      movie.genre.toLowerCase().includes(searchGenre.toLowerCase())
    );
  };
  const matchRating = (movie, searchRating) => {
    switch (searchRating) {
      case "All":
        return true;
      case "Good":
        return movie.rating > 8;
      case "Bad":
        return movie.rating < 5;
      case "Ok":
        return movie.rating >= 5 && movie.rating < 8;
      default:
        return false;
    }
  };
  const toUpperCase = (genreType) => {
    return genreType.charAt(0).toUpperCase() + genreType.slice(1);
  };
  const filteredMovies = movies.filter(
    (movie) =>
      matchTitle(movie, searchTerm) &&
      matchGenre(movie, searchGenre) &&
      matchRating(movie, searchRating)
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search Movies..."
        className="searchBox"
        value={searchTerm}
        onChange={handleSearchTerm}
      ></input>
      <div className="filter-bar">
        <div className="filter-slot">
          <label className="filter-label">All Genre</label>
          <select
            className="filter-dropdown"
            value={searchGenre}
            onChange={handleSearchGenre}
          >
            {" "}
            {(updateGenreList || []).map((genreType) => {
              return <option>{toUpperCase(genreType)}</option>;
            })}
          </select>
        </div>
        <div className="filter-slot">
          <label className="filter-label">All Rating</label>
          <select
            className="filter-dropdown"
            value={searchRating}
            onChange={handleSearchRating}
          >
            <option>All</option>
            <option>Good</option>
            <option>Ok</option>
            <option>Bad</option>
          </select>
        </div>
      </div>

      <div className="moviesGrid">
        {filteredMovies.map((movie) => {
          return (
            <MovieCard
              key={movie.id}
              movie={movie}
              isWatchListed={watchList.includes(movie.id)}
              toggleWatchList={toggleWatchList}
            ></MovieCard>
          );
        })}
      </div>
      <p
        className="subTitle"
        style={{ display: filteredMovies.length === 0 ? "block" : "none" }}
      >
        No Movies Found
      </p>
    </div>
  );
};

export default MoviesGrid;
