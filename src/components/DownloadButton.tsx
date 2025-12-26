import React from 'react';
import {Download} from 'lucide-react';

interface Props {
    onDownload: () => void;
    accent?: string;
}

const DownloadButton: React.FC<Props> = ({ onDownload, accent }) => {
    return (
        <button
            onClick={onDownload}
            className="absolute bottom-8 right-24 z-50 p-3 rounded-full backdrop-blur-xl border-2 text-white hover:scale-110 active:scale-95 transition-all shadow-2xl"
            style={{
                background: 'rgba(255, 255, 255, 0.1)',
                borderColor: accent || 'transparent'
            }}
            aria-label="Download story"
        >
            <Download size={22} strokeWidth={2.5} />
        </button>
    );
};

export default DownloadButton;

