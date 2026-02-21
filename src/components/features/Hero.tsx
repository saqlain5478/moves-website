import React from 'react';
import { Play, Plus } from 'lucide-react';

interface HeroProps {
    title: string;
    description: string;
    images: string[];
}

const Hero: React.FC<HeroProps> = ({ title, description, images }) => {
    return (
        <div className="relative h-[80vh] rounded-3xl overflow-hidden mb-12 group">
            {/* Background Grid */}
            <div className="absolute inset-0 grid grid-cols-2 md:grid-cols-3 gap-1 opacity-60">
                {images.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt="Background"
                        className="w-full h-full object-cover"
                    />
                ))}
            </div>
            {/* Darker Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-black/95 to-black/60">
                <div className="absolute bottom-12 left-12 max-w-2xl">
                    <span className="text-accent font-bold tracking-widest text-sm mb-4 block">NEW RELEASE</span>
                    <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight uppercase">{title}</h2>
                    <p className="text-text-muted text-lg mb-8 line-clamp-3">{description}</p>
                    <div className="flex items-center gap-4">
                        <button className="btn-primary flex items-center gap-2">
                            <Play className="w-5 h-5 fill-current" /> Watch Now
                        </button>
                        <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-md font-semibold backdrop-blur-md transition-all flex items-center gap-2">
                            <Plus className="w-5 h-5" /> Watchlist
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
