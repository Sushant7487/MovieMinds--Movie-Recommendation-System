
// import React from "react";

// const GptMovieSuggestions = ({ movies }) => { // Accept movies as props
//   return (
//     <div className="mt-4 p-4">
//       <h2 className="text-xl font-bold text-white">Movie Suggestions:</h2>
//       <ul className="text-white mt-2">
//         {movies.length > 0 ? (
//           movies.map((movie, index) => <li key={index} className="py-1">{movie}</li>)
//         ) : (
//           <p>No results yet. Try searching!</p>
//         )}
//       </ul>
//     </div>
//   );
// };

// export default GptMovieSuggestions;



import React from 'react'
import { useSelector } from 'react-redux'
import MovieList from "./MovieList"

const GptMovieSuggestions = () => {
  const{movieResults, movieNames} = useSelector((store) => store.gpt);
  if(!movieNames) return null;
  return (
    <div className='p-4 m-4 bg-black text-whit bg-opacity-90'>
      <div>
        {movieNames.map((movieName,index)=>(
          <MovieList key={movieName}
          title={movieName}
          movies={movieResults[index]}/>
        ))}</div>
        </div>
      );
    };


export default GptMovieSuggestions;
