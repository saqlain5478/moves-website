import React from 'react';
import { Home, Film, Tv, Clock, Star, Flame } from 'lucide-react';

const CATEGORIES = [
    { name: 'Home', icon: Home, active: true },
    { name: 'Movies', icon: Film },
    { name: 'TV Shows', icon: Tv },
    { name: 'Trending', icon: Flame },
    { name: 'Top Rated', icon: Star },
    { name: 'Recently Added', icon: Clock },
];

interface SidebarFilterProps {
    activeCategory: string;
    onCategorySelect: (category: string) => void;
}

const SidebarFilter: React.FC<SidebarFilterProps> = ({ activeCategory, onCategorySelect }) => {
    return (
        <aside className="hidden lg:flex flex-col w-64 fixed left-6 top-24 bottom-6 bg-card/40 backdrop-blur-sm rounded-3xl border border-white/5 p-6 overflow-y-auto">
            <div className="mb-8">
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-widest mb-4 px-3">Menu</h3>
                <nav className="space-y-1">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat.name}
                            onClick={() => onCategorySelect(cat.name)}
                            className={`flex items-center w-full gap-3 px-3 py-3 rounded-xl transition-all duration-200 ${activeCategory === cat.name
                                ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                : 'text-text-muted hover:bg-white/5 hover:text-text-main'
                                }`}
                        >
                            <cat.icon className="w-5 h-5" />
                            <span className="font-semibold text-sm">{cat.name}</span>
                        </button>
                    ))}
                </nav>
            </div>

            <div>
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-widest mb-4 px-3">Genres</h3>
                <nav className="space-y-1">
                    {['Action', 'Sci-Fi', 'Comedy', 'Drama', 'Horror', 'Romance'].map((genre) => (
                        <button
                            key={genre}
                            onClick={() => onCategorySelect(genre)}
                            className={`flex items-center w-full gap-3 px-3 py-2 transition-all text-sm font-medium ${activeCategory === genre
                                ? 'text-primary'
                                : 'text-text-muted hover:text-text-main hover:translate-x-1'}`}
                        >
                            <span className={`w-1.5 h-1.5 rounded-full ${activeCategory === genre ? 'bg-primary' : 'bg-white/20'}`} />
                            {genre}
                        </button>
                    ))}
                </nav>
            </div>
        </aside>
    );
};

export default SidebarFilter;
