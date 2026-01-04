import { useEffect, useState } from "react";
import omdb from "../services/omdb";

const Banner = () => {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchBannerMovie = async () => {
      try {
        // You can change this title anytime
        const res = await omdb.get("", {
          params: {
            t: "Avengers Endgame",
            plot: "full",
          },
        });

        if (res.data && res.data.Response === "True") {
          setMovie(res.data);
        }
      } catch (error) {
        console.error("Banner fetch error:", error);
      }
    };

    fetchBannerMovie();
  }, []);

  if (!movie || !movie.Poster || movie.Poster === "N/A") return null;

  return (
    <header
      className="h-[75vh] bg-cover bg-center flex items-end"
      style={{
        backgroundImage: `linear-gradient(
          rgba(0,0,0,0.3),
          rgba(0,0,0,0.8)
        ), url(${movie.Poster})`,
      }}
    >
      <div className="p-10 max-w-2xl">
        <h1 className="text-4xl font-bold mb-4">
          {movie.Title}
        </h1>

        <p className="text-sm mb-6 line-clamp-3">
          {movie.Plot}
        </p>

        <div className="flex gap-4">
          <button className="bg-white text-black px-6 py-2 rounded font-semibold hover:bg-gray-300">
            ▶ Play
          </button>

          <button className="bg-gray-700 text-white px-6 py-2 rounded font-semibold hover:bg-gray-600">
            ℹ More Info
          </button>
        </div>
      </div>
    </header>
  );
};

export default Banner;

  