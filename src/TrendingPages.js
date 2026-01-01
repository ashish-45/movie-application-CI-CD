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