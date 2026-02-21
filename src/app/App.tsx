import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import Navbar from '../components/layouts/Navbar'
import SidebarFilter from '../components/features/SidebarFilter'
import WatchlistDrawer from '../components/features/WatchlistDrawer'
import Home from './Home'
import MovieDetails from './MovieDetails'
import WatchPage from './WatchPage'

function AppContent() {
  const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);
  const [watchlist, setWatchlist] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Home');
  const navigate = useNavigate();

  // Load watchlist from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('moves_watchlist');
    if (saved) setWatchlist(JSON.parse(saved));
  }, []);

  // Save watchlist to localStorage
  useEffect(() => {
    localStorage.setItem('moves_watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  const toggleWatchlist = () => setIsWatchlistOpen(!isWatchlistOpen);

  const addToWatchlist = (movie: any) => {
    if (!watchlist.find(m => m.id === movie.id)) {
      setWatchlist([...watchlist, movie]);
    }
  };

  const removeFromWatchlist = (id: number) => {
    setWatchlist(watchlist.filter(m => m.id !== id));
  };

  return (
    <div className="min-h-screen bg-background text-text-main">
      <Navbar
        onWatchlistToggle={toggleWatchlist}
        watchlistCount={watchlist.length}
        onSearch={setSearchQuery}
      />

      <div className="flex">
        <SidebarFilter
          activeCategory={activeCategory}
          onCategorySelect={setActiveCategory}
        />

        <main className="pt-24 pb-12 px-6 lg:ml-72 flex-1 max-w-7xl mx-auto">
          <Routes>
            <Route path="/" element={<Home onAddMovie={addToWatchlist} searchQuery={searchQuery} activeCategory={activeCategory} />} />
            <Route path="/details/:id" element={<MovieDetails />} />
            <Route path="/watch/:id" element={<WatchPage />} />
          </Routes>
        </main>
      </div>

      <WatchlistDrawer
        isOpen={isWatchlistOpen}
        onClose={toggleWatchlist}
        movies={watchlist}
        onRemove={removeFromWatchlist}
      />

      <footer className="border-t border-white/5 py-12 px-6 text-center text-text-muted text-sm lg:ml-72">
        <p>© 2026 MOVES - Modern Cinema Experience</p>
      </footer>
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
