import React, { useState, useEffect } from 'react';
import Hero from '../components/features/Hero';
import MovieGrid from '../components/features/MovieGrid';

const MOCK_HERO = {
    title: "The Cinematic Experience",
    description: "Dive into the most immersive movies and dramas. Experience high-quality streaming like never before on MOVES.",
    images: [
        "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=1000",
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1000",
        "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=1000",
        "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=1000",
        "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1000",
        "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1000"
    ]
}

interface HomeProps {
    onAddMovie: (movie: any) => void;
    searchQuery: string;
    activeCategory: string;
}

const Home: React.FC<HomeProps> = ({ onAddMovie, searchQuery, activeCategory }) => {
    const [movies, setMovies] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/movies')
            .then(res => res.json())
            .then(data => {
                setMovies(data);
            })
            .catch(err => console.error('Error fetching movies:', err))
            .finally(() => setLoading(false));
    }, []);

    const filteredMovies = movies.filter(movie => {
        const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory === 'Home' ||
            activeCategory === 'Movies' || // Simple hack for now
            movie.genre.includes(activeCategory);
        return matchesSearch && matchesCategory;
    });

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[50vh]">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <>
            <Hero {...MOCK_HERO} />
            <MovieGrid
                title={searchQuery ? `Search Results for "${searchQuery}"` : activeCategory === 'Home' ? "Trending Now" : activeCategory}
                movies={filteredMovies}
                onAddMovie={onAddMovie}
            />
            {!searchQuery && activeCategory === 'Home' && (
                <MovieGrid title="Recommended for You" movies={movies.slice().reverse()} onAddMovie={onAddMovie} />
            )}
        </>
    );
};

export default Home;
