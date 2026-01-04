import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import MovieRow from "../components/MovieRow";
import Banner from "../components/Banner";
import MovieModal from "../components/MovieModal";
import omdb from "../services/omdb";
import requests from "../utils/requests";

const Home = () => {
  const [movies, setMovies] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      const allMovies = {};

      for (const key in requests) {
        const res = await omdb.get("", {
          params: { s: requests[key] },
        });

        allMovies[key] =
          res.data.Response === "True" ? res.data.Search : [];
      }

      setMovies(allMovies);
      setLoading(false);
    };

    fetchMovies();
  }, []);

  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <Banner />

      {loading && (
        <p className="text-center mt-20 text-gray-400">
          Loading movies...
        </p>
      )}

      {Object.entries(movies).map(([key, value]) =>
        value.length > 0 ? (
          <MovieRow
            key={key}
            title={key.toUpperCase()}
            movies={value}
            onMovieClick={setSelectedMovie}
          />
        ) : null
      )}

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
};

export default Home;

