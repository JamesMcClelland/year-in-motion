import React from 'react';
import { Share2 } from 'lucide-react';

interface Props {
    onShare: () => void;
    accent?: string;
}

const ShareButton: React.FC<Props> = ({ onShare, accent }) => {
    return (
        <button
            onClick={onShare}
            className="absolute bottom-8 right-6 z-50 p-4 rounded-full backdrop-blur-xl border-2 text-white hover:scale-110 active:scale-95 transition-all shadow-2xl"
            style={{
                background: 'rgba(255, 255, 255, 0.1)',
                borderColor: accent || 'transparent'
            }}
            aria-label="Share story"
        >
            <Share2 size={22} strokeWidth={2.5} />
        </button>
    );
};

export default ShareButton;

