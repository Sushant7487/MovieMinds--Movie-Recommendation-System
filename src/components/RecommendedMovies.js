// components/RecommendedMovies.js

import { useSelector } from "react-redux";
import MovieCard from "./MovieCard";

const RecommendedMovies = () => {
  const movies = useSelector((state) => state.gpt.recommendedMovies);
  const status = useSelector((state) => state.gpt.status);

  if (status === "loading") return <p className="text-center">Loading...</p>;
  if (!movies || movies.length === 0) return null;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4 text-white">Recommended Movies</h2>
      <div className="flex flex-wrap gap-4 justify-center">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default RecommendedMovies;
