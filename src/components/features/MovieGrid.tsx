import React from 'react';
import MovieCard from './MovieCard';

interface Movie {
    id: number;
    title: string;
    rating: number;
    genre: string;
    poster: string;
}

interface MovieGridProps {
    title: string;
    movies: Movie[];
    onAddMovie?: (movie: Movie) => void;
}

const MovieGrid: React.FC<MovieGridProps> = ({ title, movies, onAddMovie }) => {
    return (
        <section className="mb-12">
            <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold">{title}</h3>
                <a href="#" className="text-primary text-sm font-semibold hover:underline">View All</a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {movies.map((movie) => (
                    <MovieCard key={movie.id} {...movie} onAdd={onAddMovie} />
                ))}
            </div>
        </section>
    );
};

export default MovieGrid;
