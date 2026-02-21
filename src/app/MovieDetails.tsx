import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Play, Plus, Clock, Star, Share2 } from 'lucide-react';

const MovieDetails: React.FC = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`http://localhost:5000/api/movies/${id}`)
            .then(res => res.json())
            .then(data => setMovie(data))
            .catch(err => console.error('Error fetching movie details:', err))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[70vh]">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!movie) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold">Movie not found</h2>
                <Link to="/" className="text-primary hover:underline mt-4 block">Back to Home</Link>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in duration-500">
            {/* Backdrop */}
            <div className="relative h-[50vh] -mx-6 -mt-24 mb-12">
                <img
                    src={movie.backdrop || movie.poster}
                    className="w-full h-full object-cover"
                    alt="Backdrop"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
            </div>

            <div className="flex flex-col md:flex-row gap-8 relative z-10 -mt-32">
                {/* Poster */}
                <div className="w-64 flex-shrink-0 shadow-2xl rounded-2xl overflow-hidden self-center md:self-start">
                    <img src={movie.poster} alt="Poster" />
                </div>

                {/* Info */}
                <div className="flex-1 pt-8">
                    <div className="flex items-center gap-4 mb-4">
                        <span className="bg-primary px-3 py-1 rounded text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-primary/30">Top Rated</span>
                        <div className="flex items-center gap-1 text-accent">
                            <Star className="w-4 h-4 fill-current" />
                            <span className="font-bold">{movie.rating}</span>
                        </div>
                        <div className="flex items-center gap-1 text-text-muted text-sm font-medium">
                            <Clock className="w-4 h-4" />
                            <span>{movie.duration || '2h 28m'}</span>
                        </div>
                    </div>

                    <h1 className="text-5xl font-black mb-6 tracking-tight uppercase">{movie.title}</h1>
                    <p className="text-text-muted text-lg mb-8 max-w-2xl leading-relaxed">
                        {movie.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                        <Link to={`/watch/${id}`} className="btn-primary flex items-center gap-3 scale-110 origin-left">
                            <Play className="w-5 h-5 fill-current" /> Watch Movie
                        </Link>
                        <button className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-lg font-bold transition-all flex items-center gap-2 backdrop-blur-md border border-white/5">
                            <Plus className="w-5 h-5" /> Add to Watchlist
                        </button>
                        <button className="p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors border border-white/5">
                            <Share2 className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/5">
                        <div>
                            <h4 className="text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Director</h4>
                            <p className="font-semibold">{movie.director || 'Christopher Nolan'}</p>
                        </div>
                        <div>
                            <h4 className="text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Genre</h4>
                            <p className="font-semibold">{Array.isArray(movie.genre) ? movie.genre.join(', ') : movie.genre}</p>
                        </div>
                        <div>
                            <h4 className="text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Cast</h4>
                            <p className="font-semibold">{Array.isArray(movie.cast) ? movie.cast.join(', ') : (movie.cast || 'Leonardo DiCaprio')}</p>
                        </div>
                        <div>
                            <h4 className="text-xs font-bold text-text-muted uppercase tracking-widest mb-2">Year</h4>
                            <p className="font-semibold">{movie.year || 2010}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
