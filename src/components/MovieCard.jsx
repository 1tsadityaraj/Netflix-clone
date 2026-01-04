const MovieCard = ({ movie, onClick }) => {
  if (!movie?.Poster || movie.Poster === "N/A") return null;

  return (
    <img
      src={movie.Poster}
      alt={movie.Title}
      className="w-[180px] cursor-pointer hover:scale-105 transition"
      onClick={() => {
        alert("CLICKED: " + movie.Title);
        onClick(movie);
      }}
    />
  );
};

export default MovieCard;


  
  
  
  
  
  
  
