import React, { useState } from 'react';
import { Search, Heart, User, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import AuthModal from '../features/AuthModal';

interface NavbarProps {
    onWatchlistToggle: () => void;
    watchlistCount: number;
    onSearch: (query: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onWatchlistToggle, watchlistCount, onSearch }) => {
    const { user, logout } = useAuth();
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);

    return (
        <>
            <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <h1 className="text-2xl font-bold text-primary tracking-tighter cursor-pointer">MOVES</h1>
                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-text-muted">
                        <a href="#" className="text-text-main hover:text-primary transition-colors">Home</a>
                        <a href="#" className="hover:text-primary transition-colors">Movies</a>
                        <a href="#" className="hover:text-primary transition-colors">TV Shows</a>
                        <a href="#" className="hover:text-primary transition-colors">New & Popular</a>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="relative hidden sm:block">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                        <input
                            type="text"
                            placeholder="Search movies..."
                            onChange={(e) => onSearch(e.target.value)}
                            className="bg-card w-64 pl-10 pr-4 py-2 rounded-full text-sm border border-white/5 focus:outline-none focus:border-primary/50 transition-all"
                        />
                    </div>
                    <div className="relative">
                        <Heart
                            onClick={onWatchlistToggle}
                            className="w-6 h-6 text-text-muted hover:text-primary cursor-pointer transition-colors"
                        />
                        {watchlistCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border border-background">
                                {watchlistCount}
                            </span>
                        )}
                    </div>

                    <div className="relative">
                        {user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setShowUserMenu(!showUserMenu)}
                                    className="flex items-center gap-2 hover:bg-white/5 p-1 rounded-full transition-all"
                                >
                                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center font-bold text-white text-xs">
                                        {user.username[0].toUpperCase()}
                                    </div>
                                </button>

                                {showUserMenu && (
                                    <div className="absolute top-12 right-0 w-48 bg-card border border-white/10 rounded-2xl shadow-2xl py-2 animate-in fade-in slide-in-from-top-2">
                                        <div className="px-4 py-2 border-b border-white/5">
                                            <p className="text-sm font-bold truncate">{user.username}</p>
                                            <p className="text-xs text-text-muted truncate">{user.email}</p>
                                        </div>
                                        <button
                                            onClick={logout}
                                            className="w-full text-left px-4 py-3 text-sm flex items-center gap-2 hover:bg-white/5 text-red-400 transition-colors"
                                        >
                                            <LogOut className="w-4 h-4" /> Sign Out
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <button
                                onClick={() => setIsAuthModalOpen(true)}
                                className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-red-700 text-white rounded-full text-sm font-bold transition-all shadow-lg shadow-primary/20"
                            >
                                <User className="w-4 h-4" /> Sign In
                            </button>
                        )}
                    </div>
                </div>
            </nav>

            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
            />
        </>
    );
};

export default Navbar;
