// import React from "react";
// import GptSearchBar from "./GptSearchBar";
// import GptMovieSuggestions from "./GptMovieSuggestions";
// import { BG_IMG } from "../utils/constants";

// const GptSearch = () => {
//   return (
//     <div>
//       <div className="absolute -z-10">
//         <img src={BG_IMG} alt="bg-image" />
//       </div>
//       <GptSearchBar />
//       <GptMovieSuggestions />
//     </div>
//   );
// };

// export default GptSearch;




import React, { useState } from "react";
import GptSearchBar from "./GptSearchBar";
import GptMovieSuggestions from "./GptMovieSuggestions";
import { BG_IMG } from "../utils/constants";

const GptSearch = () => {
  const [movies, setMovies] = useState([]); // Centralized movie state

  return (
    <div>
      <div className="fixed -z-10">
        <img src={BG_IMG} alt="bg-image" />
      </div>
      <GptSearchBar setMovies={setMovies} /> {/* Pass setMovies here */}
      <GptMovieSuggestions movies={movies} /> {/* Pass movies here */}
    </div>
  );
};

export default GptSearch;