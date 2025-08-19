import React, { useState } from "react";
import MovieCard from "./MovieCard";
import TrailerModal from "./TrailerModal";

const MovieList = ({ title, movies }) => {
  const [selectedMovieId, setSelectedMovieId] = useState(null);

  if (!movies || movies.length === 0) {
    return <div className="text-white p-4">No movies available</div>;
  }

  return (
    <div className="px-6">
      <h1 className="text-2xl py-2 text-white">{title}</h1>
      <div className="flex overflow-x-scroll">
        <div className="flex">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              posterPath={movie.poster_path}
              onClick={() => setSelectedMovieId(movie.id)}
            />
          ))}
        </div>
      </div>

      {selectedMovieId && (
        <TrailerModal
          movieId={selectedMovieId}
          onClose={() => setSelectedMovieId(null)}
        />
      )}
    </div>
  );
};

export default MovieList;
