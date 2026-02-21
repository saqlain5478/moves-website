import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Maximize, Settings, Volume2, SkipForward } from 'lucide-react';

const WatchPage: React.FC = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    return (
        <div className="fixed inset-0 bg-black z-[100] flex flex-col">
            {/* Header */}
            <div className="p-6 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent absolute top-0 w-full z-10 transition-opacity hover:opacity-100 opacity-0 duration-300">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 hover:bg-white/10 px-4 py-2 rounded-lg transition-colors"
                >
                    <ChevronLeft className="w-6 h-6" />
                    <span className="font-bold">Exit Player</span>
                </button>
                <div className="text-center">
                    <h2 className="font-bold text-lg">Inception</h2>
                    <span className="text-xs text-text-muted">Currently Playing</span>
                </div>
                <div className="w-24" /> {/* Spacer */}
            </div>

            {/* Video Player Placeholder */}
            <div className="flex-1 relative group bg-[#020617] flex items-center justify-center grayscale-[0.5]">
                <img
                    src="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070"
                    className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
                    alt="Video Background"
                />
                <div className="text-center z-10">
                    <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6 animate-pulse mx-auto border-2 border-primary/50">
                        <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-primary border-b-[15px] border-b-transparent ml-2" />
                    </div>
                    <h3 className="text-2xl font-black tracking-widest text-primary">INITIALIZING STREAM</h3>
                    <p className="text-text-muted mt-2">Connecting to secure cinematic servers...</p>
                </div>

                {/* Controls Overlay */}
                <div className="absolute bottom-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {/* Progress Bar */}
                    <div className="h-1.5 w-full bg-white/20 rounded-full mb-6 cursor-pointer relative overflow-hidden group/progress">
                        <div className="h-full bg-primary w-[45%] rounded-full relative">
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary border-4 border-white rounded-full opacity-0 group-hover/progress:opacity-100 transition-opacity shadow-lg" />
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-8">
                            <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-white border-b-[10px] border-b-transparent cursor-pointer hover:scale-110 transition-transform" />
                            <SkipForward className="w-6 h-6 cursor-pointer hover:text-primary transition-colors" />
                            <div className="flex items-center gap-3 group/vol">
                                <Volume2 className="w-6 h-6 cursor-pointer hover:text-primary transition-colors" />
                                <div className="w-24 h-1 bg-white/20 rounded-full overflow-hidden">
                                    <div className="h-full bg-white w-2/3" />
                                </div>
                            </div>
                            <span className="text-sm font-medium font-mono">42:15 / 2:28:00</span>
                        </div>

                        <div className="flex items-center gap-6">
                            <Settings className="w-6 h-6 cursor-pointer hover:text-primary transition-colors" />
                            <Maximize className="w-6 h-6 cursor-pointer hover:text-primary transition-colors" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WatchPage;
