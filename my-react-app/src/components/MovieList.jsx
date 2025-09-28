import React, { useState, useEffect } from 'react';
import MovieCard from './MovieCard';
import Filter from './Filter';
import AddMovieForm from './AddMovieForm';
import '.././App.css';

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [titleFilter, setTitleFilter] = useState('');
  const [rateFilter, setRateFilter] = useState(0);

  const API_KEY = '64ac5a076e69c55f05593018ef7069c5';

  // Fetch movies (discover or search depending on titleFilter)
  const getMovies = () => {
    const url = titleFilter
      ? `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${titleFilter}`
      : `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}`;

    fetch(url)
      .then((res) => res.json())
      .then((json) => {
        if (json.results) {
          const mappedMovies = json.results.map((m) => ({
            id: m.id,
            title: m.title,
            description: m.overview,
            posterURL: `https://image.tmdb.org/t/p/w500${m.poster_path}`,
            rating: m.vote_average,
          }));
          setMovies(mappedMovies);
        }
      })
      .catch((err) => console.error('Error fetching movies:', err));
  };

  useEffect(() => {
    getMovies();
  }, [titleFilter]); // refetch whenever search changes

  // Add movie manually
  const addMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  // Apply local rating filter
  const filteredMovies = movies.filter((m) => m.rating >= rateFilter);

  return (
    <div>
      <h1>🎬 My Movie App</h1>
      <Filter
        titleFilter={titleFilter}
        setTitleFilter={setTitleFilter}
        setRateFilter={setRateFilter}
      />
      <AddMovieForm onAdd={addMovie} />
      <div className="movie-container">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;


