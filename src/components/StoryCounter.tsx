import React from 'react';

interface Props {
    current: number;
    total: number;
    accent?: string;
}

const StoryCounter: React.FC<Props> = ({ current, total, accent }) => {
    return (
        <div className="absolute bottom-8 left-6 z-50 px-4 py-2 rounded-full backdrop-blur-xl border-2 text-white font-black text-sm tracking-wide"
             style={{
                 background: 'rgba(0, 0, 0, 0.3)',
                 borderColor: accent || 'transparent',
                 fontFamily: 'Courier New, monospace'
             }}
        >
            {current} / {total}
        </div>
    );
};

export default StoryCounter;

