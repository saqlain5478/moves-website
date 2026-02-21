import React from 'react';
import { X, Play, Trash2 } from 'lucide-react';

interface Movie {
    id: number;
    title: string;
    poster: string;
}

interface WatchlistDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    movies: Movie[];
    onRemove: (id: number) => void;
}

const WatchlistDrawer: React.FC<WatchlistDrawerProps> = ({ isOpen, onClose, movies, onRemove }) => {
    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 bg-black/60 z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            />

            {/* Drawer */}
            <div className={`fixed right-0 top-0 h-full w-full max-w-sm bg-card z-[70] shadow-2xl transition-transform duration-300 border-l border-white/5 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="p-6 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-bold">Your Watchlist</h3>
                        <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-4">
                        {movies.length === 0 ? (
                            <div className="text-center py-12 text-text-muted">
                                <p>Your watchlist is empty.</p>
                                <p className="text-sm mt-2">Add some movies to watch later!</p>
                            </div>
                        ) : (
                            movies.map((movie) => (
                                <div key={movie.id} className="flex gap-4 p-3 bg-white/5 rounded-xl group hover:bg-white/10 transition-colors">
                                    <img src={movie.poster} className="w-16 h-24 object-cover rounded-lg" alt={movie.title} />
                                    <div className="flex-1 flex flex-col justify-between py-1">
                                        <div>
                                            <h4 className="font-bold text-sm line-clamp-1">{movie.title}</h4>
                                            <span className="text-xs text-text-muted">Movie</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <button className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                                                <Play className="w-3 h-3 fill-current" /> Watch
                                            </button>
                                            <button
                                                onClick={() => onRemove(movie.id)}
                                                className="text-xs text-text-muted hover:text-red-500 transition-colors flex items-center gap-1"
                                            >
                                                <Trash2 className="w-3 h-3" /> Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <div className="pt-6 border-t border-white/5">
                        <button className="w-full btn-primary">Start Binge Watching</button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default WatchlistDrawer;
