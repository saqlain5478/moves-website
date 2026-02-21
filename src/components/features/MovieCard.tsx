import React from 'react';
import { Plus, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

interface MovieCardProps {
    id: number;
    title: string;
    rating: number;
    genre: string;
    poster: string;
    onAdd?: (movie: any) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ id, title, rating, genre, poster, onAdd }) => {
    return (
        <div className="movie-card aspect-[2/3] relative group">
            <img
                src={poster}
                alt={title}
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                <h4 className="font-bold mb-1 truncate">{title}</h4>
                <div className="flex items-center gap-2 text-xs text-text-muted mb-3">
                    <span className="text-accent font-bold">{rating}</span>
                    <span>•</span>
                    <span>{genre}</span>
                </div>
                <div className="flex gap-2">
                    <Link
                        to={`/details/${id}`}
                        className="flex-1 py-2 bg-primary text-[10px] font-bold rounded hover:bg-red-700 transition-colors flex items-center justify-center gap-1"
                    >
                        <Play className="w-3 h-3 fill-current" /> WATCH
                    </Link>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onAdd?.({ id, title, rating, genre, poster });
                        }}
                        className="p-2 bg-white/10 hover:bg-white/20 rounded flex items-center justify-center transition-colors"
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MovieCard;
