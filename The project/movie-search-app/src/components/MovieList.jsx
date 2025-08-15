import PropTypes from "prop-types";
import MovieCard from "./MovieCard";

function MovieList({ movies, onMovieClick }) {
  if (movies.length === 0) return <p>No movies found.</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} onClick={onMovieClick} />
      ))}
    </div>
  );
}

MovieList.propTypes = {
  movies: PropTypes.array.isRequired,
  onMovieClick: PropTypes.func.isRequired,
};

export default MovieList;
