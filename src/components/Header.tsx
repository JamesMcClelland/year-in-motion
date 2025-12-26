import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface Props {
    muted: boolean;
    toggleMute: () => void;
}

const Header: React.FC<Props> = ({ muted, toggleMute }) => {
    return (
        <div className="absolute top-4 left-0 right-0 z-50 px-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-black text-white text-sm">
                    AX
                </div>
            </div>
            <button
                onClick={toggleMute}
                className="p-2 rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/30 transition-colors"
                aria-label="Toggle mute"
            >
                {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
        </div>
    );
};

export default Header;

