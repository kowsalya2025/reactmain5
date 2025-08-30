// src/components/MovieList.jsx
import React from "react";
import MovieCard from "./MovieCard";

const MovieList = () => {
  const movies = [
    {
      title: "Inception",
      rating: 5,
      isTrending: true,
      poster: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg",
    },
    {
      title: "Interstellar",
      rating: 4,
      isTrending: false,
      poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    },
    {
      title: "The Dark Knight",
      rating: 5,
      isTrending: true,
      poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-6 p-6">
      {movies.map((movie, index) => (
        <MovieCard
          key={index}
          title={movie.title}
          rating={movie.rating}
          isTrending={movie.isTrending}
          poster={movie.poster}
          footer={
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg">
              Watch Now
            </button>
          }
        />
      ))}
    </div>
  );
};

export default MovieList;



