import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import gemini from "../utils/gemini";
import { API_OPTIONS } from "../utils/constants";
import { addGptMovieResult } from "../utils/gptSlice";

const GptSearchBar = ({ setMovies }) => {
  const dispatch = useDispatch();
  const langKey = useSelector((store) => store.config.lang);
  const searchText = useRef(null);
  const [loading, setLoading] = useState(false);

  // Search movie in TMDB
  const searchMovieTMDB = async (movie) => {
    const data = await fetch(
      "https://api.themoviedb.org/3/search/movie?query=" +
        movie +
        "&include_adult=false&language=en-US&page=1",
      API_OPTIONS
    );
    const json = await data.json();
    return json.results;
  };

  const handleGptSearchClick = async () => {
    const query = searchText.current.value.trim();
    if (!query) return;

    setLoading(true);

    try {
      // Get movie names from Gemini
      const movieNames = await gemini(query);
      console.log("Gemini Suggested Movies:", movieNames);

      // Search each movie in TMDB
      const promiseArray = movieNames.map((movie) => searchMovieTMDB(movie));
      const tmdbResults = await Promise.all(promiseArray);

      // Flatten and filter nulls
      const flattenedResults = tmdbResults.flat().filter(Boolean);

      // Update parent and store
      if (setMovies) setMovies(flattenedResults);
      dispatch(addGptMovieResult({ movieNames, movieResults: tmdbResults }));
    } catch (error) {
      console.error("Search failed:", error);
    }

    setLoading(false);
  };

  return (
    <div className="pt-[10%] flex justify-center">
      <form
        className="w-1/2 bg-black flex items-center rounded-xl shadow-md"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          ref={searchText}
          type="text"
          className="p-4 m-4 flex-grow rounded-lg text-black"
          placeholder="Search movies..."
        />
        <button
          className={`py-2 px-4 mr-4 rounded-lg transition-all duration-200 ${
            loading
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-red-700 hover:bg-red-800 active:scale-95 cursor-pointer"
          } text-white font-semibold`}
          onClick={handleGptSearchClick}
          disabled={loading}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>
    </div>
  );
};

export default GptSearchBar;
