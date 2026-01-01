import React, { useState, useEffect } from 'react';
import { Search, Film, Star, Calendar, TrendingUp } from 'lucide-react';

// Navigation Component
const Navigation = ({ currentPage, setCurrentPage }) => {
  return (
    <nav className="bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Film className="w-8 h-8" />
            <span className="text-2xl font-bold">MovieHub</span>
          </div>
          <div className="flex space-x-4">
            <button
              onClick={() => setCurrentPage('search')}
              className={`px-4 py-2 rounded-lg transition-all ${
                currentPage === 'search'
                  ? 'bg-white text-purple-600 font-semibold'
                  : 'hover:bg-purple-700'
              }`}
            >
              Search Movies
            </button>
            <button
              onClick={() => setCurrentPage('trending')}
              className={`px-4 py-2 rounded-lg transition-all ${
                currentPage === 'trending'
                  ? 'bg-white text-purple-600 font-semibold'
                  : 'hover:bg-purple-700'
              }`}
            >
              Trending
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// Movie Card Component
const MovieCard = ({ movie }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-all hover:scale-105 hover:shadow-xl">
      <div className="relative h-80">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
          alt={movie.Title}
          className="w-full h-full object-cover"
        />
        {movie.imdbRating && (
          <div className="absolute top-2 right-2 bg-yellow-400 text-black px-2 py-1 rounded-full flex items-center space-x-1 font-bold">
            <Star className="w-4 h-4 fill-current" />
            <span>{movie.imdbRating}</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1">{movie.Title}</h3>
        <div className="flex items-center text-gray-600 text-sm space-x-4">
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{movie.Year}</span>
          </div>
          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">{movie.Type}</span>
        </div>
      </div>
    </div>
  );
};

// Search Page Component
const SearchPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchMovies = async (query) => {
    if (!query.trim()) return;
    
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=c3fd2b63`);
      const data = await response.json();
      
      if (data.Response === 'True') {
        setMovies(data.Search);
      } else {
        setError(data.Error);
        setMovies([]);
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    searchMovies(searchTerm);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchMovies(searchTerm);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Search Movies</h1>
        <p className="text-gray-600">Find your favorite movies, series, and more</p>
      </div>

      <div className="mb-8">
        <div className="max-w-2xl mx-auto relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Search for movies, series..."
            className="w-full px-6 py-4 rounded-full border-2 border-gray-300 focus:border-purple-500 focus:outline-none text-lg"
          />
          <button
            onClick={handleSearch}
            className="absolute right-2 top-2 bg-purple-600 text-white p-3 rounded-full hover:bg-purple-700 transition-colors"
          >
            <Search className="w-6 h-6" />
          </button>
        </div>
      </div>

      {loading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-600 border-t-transparent"></div>
        </div>
      )}

      {error && (
        <div className="text-center py-8">
          <p className="text-red-600 text-lg">{error}</p>
        </div>
      )}

      {!loading && !error && movies.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}

      {!loading && !error && movies.length === 0 && searchTerm && (
        <div className="text-center py-12 text-gray-500">
          No results found. Try a different search term.
        </div>
      )}
    </div>
  );
};

// Trending Page Component
const TrendingPage = () => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrending = async () => {
      setLoading(true);
      const searchTerms = ['avengers', 'batman', 'star wars', 'marvel'];
      const randomTerm = searchTerms[Math.floor(Math.random() * searchTerms.length)];
      
      try {
        const response = await fetch(`https://www.omdbapi.com/?s=${randomTerm}&apikey=1d9799af`);
        const data = await response.json();
        
        if (data.Response === 'True') {
          setTrendingMovies(data.Search.slice(0, 8));
        }
      } catch (err) {
        console.error('Failed to fetch trending movies');
      } finally {
        setLoading(false);
      }
    };

    fetchTrending();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-center space-x-3 mb-12">
        <TrendingUp className="w-10 h-10 text-purple-600" />
        <h1 className="text-4xl font-bold text-gray-800">Trending Movies</h1>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-600 border-t-transparent"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {trendingMovies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

// Main App Component
export default function App() {
  const [currentPage, setCurrentPage] = useState('search');

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {currentPage === 'search' ? <SearchPage /> : <TrendingPage />}
    </div>
  );
}