import MovieCard from "./MovieCard";

const MovieRow = ({ title, movies, onMovieClick }) => {
  return (
    <div className="px-6 mb-8">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>

      <div className="flex gap-4 overflow-x-auto">
        {movies.map((movie) => (
        <MovieCard
        key={movie.imdbID}
        movie={movie}
        onClick={onMovieClick}
      />
      
        ))}
      </div>
    </div>
  );
};

export default MovieRow;


