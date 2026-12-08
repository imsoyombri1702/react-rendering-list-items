import "./App.css";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <h1>Movie List Section</h1>
        <div className="movie-list">
          {movies.map((movie) => (
            <article className="movie-card" key={movie.title}>
              <img src={movie.image} alt={`${movie.title} poster`} />
              <div className="movie-details">
                <p>Title: {movie.title}</p>
                <p>Year: {movie.year}</p>
                <p>Runtime: {movie.runtime}</p>
                <p className="movie-genres">
                  <span>Genres:</span>
                  {movie.genres.map((genre) => (
                    <span className="genre-tag" key={`${movie.title}-${genre}`}>
                      {genre}
                    </span>
                  ))}
                </p>
                <p>IMDB Ratings: {movie.imdbRating}</p>
                <p>IMDB Votes: {movie.imdbVotes}</p>
                <span className="visually-hidden">
                  Director: {movie.director}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
