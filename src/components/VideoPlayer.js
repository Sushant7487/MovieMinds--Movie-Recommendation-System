// src/components/VideoPlayer.js
import YouTube from "react-youtube";

const VideoPlayer = ({ trailerId, onClose }) => {
  const opts = {
    height: "390",
    width: "100%",
    playerVars: {
      autoplay: 1,
    },
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80">
      <div className="relative w-full max-w-4xl p-4">
        <YouTube videoId={trailerId} opts={opts} />
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white text-xl bg-black/70 rounded-full px-3 py-1"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default VideoPlayer;
