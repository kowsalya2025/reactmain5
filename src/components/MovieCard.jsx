// src/components/MovieCard.jsx
import React from "react";

const MovieCard = ({ title, rating, isTrending, poster, footer }) => {
  return (
    <div className="w-64 bg-white rounded-xl shadow-lg overflow-hidden m-4 transform hover:scale-105 transition duration-300">
      {/* Poster Image */}
      <div className="relative">
       <img
  src={poster}
  alt={title}
  className="w-full aspect-video object-cover"
/>

        {isTrending && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
            🔥 Trending
          </span>
        )}
      </div>

      {/* Movie Info */}
      <div className="p-4 text-center">
        <h2 className="text-lg font-bold mb-2">{title}</h2>
        <div className="text-yellow-400 mb-2">
          {"⭐".repeat(rating)}{"☆".repeat(5 - rating)}
        </div>
            <div className="mt-4">
  {footer || (
    <button
      onClick={() => alert(`Watching ${title}...`)}
      className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
    >
      Watch Now
    </button>
  )}
</div>

      </div>
    </div>
  );
};

export default MovieCard;




