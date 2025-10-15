import React from "react";

const MovieCard = ({
  movie: {
    title,
    vote_average,
    poster_path,
    release_date,
    original_language,
    movie_id,
  },
}) => {
  return (
    <div className="movie-card">
      <img
        src={
          poster_path
            ? `https://image.tmdb.org/t/p/w500${poster_path}`
            : "/no-movie.png"
        }
        alt={title}
      />

      <div className="content">
        <h3>{title}</h3>
        <div>
          <div className="rating">
            <img src="/star.svg" alt="Rating" />
            <p>{vote_average ? vote_average.toFixed(1) : "N/A"}</p>
          </div>
          <p style={{ color: "white" }}>Rating: {vote_average}</p>
          <p style={{ color: "white" }}>
            Release Date: {release_date ? release_date.split("-")[0] : "N/A"}
          </p>
          <p className="lang">{original_language.toUpperCase()}</p>
          <p className="movie-id" style={{ color: "white" }}>
            Movie ID: {movie_id}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
