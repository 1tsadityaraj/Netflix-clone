const MovieModal = ({ movie, onClose }) => {
  console.log("🟣 MODAL RENDERED:", movie.Title);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.9)",
        zIndex: 99999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "white",
          color: "black",
          padding: "20px",
          width: "400px",
        }}
      >
        <h2>{movie.Title}</h2>
        <p>{movie.Year}</p>

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default MovieModal;
