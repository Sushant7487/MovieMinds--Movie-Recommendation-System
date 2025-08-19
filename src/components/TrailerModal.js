import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import useMovieTrailer from "../hooks/useMovieTrailer";

const TrailerModal = ({ movieId, onClose }) => {
  const dispatch = useDispatch();
  useMovieTrailer(movieId); // fetch trailer
  const trailer = useSelector((store) => store.movies.trailerVideo);

  if (!trailer?.key) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
      <div className="relative w-[90%] max-w-4xl aspect-video">
        <iframe
          className="w-full h-full rounded-lg"
          src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&controls=1`}
          title="Movie Trailer"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
        <button
          onClick={onClose}
          className="absolute top-2 right-2 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
        >
          ✕ Close
        </button>
      </div>
    </div>
  );
};

export default TrailerModal;
