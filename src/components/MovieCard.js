import React from 'react';
import { IMG_CDN_URL } from '../utils/constants';

const MovieCard = ({ posterPath, onClick }) => {
  if (!posterPath) return null;

  return (
    <div
      onClick={onClick}
      className="w-40 md:w-48 m-4 transform transition-transform duration-300 hover:scale-110 cursor-pointer"
    >
      <img
        className="rounded-md shadow-lg"
        alt="Movie Poster"
        src={IMG_CDN_URL + posterPath}
      />
    </div>
  );
};

export default MovieCard;
