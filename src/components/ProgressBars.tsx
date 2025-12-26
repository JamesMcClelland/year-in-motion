import React from 'react';
import type {Story} from './stories';

interface Props {
    stories: Story[];
    currentStory: number;
    progress: number;
}

const ProgressBars: React.FC<Props> = ({ stories, currentStory, progress }) => {
    return (
        <div className="absolute top-0 left-0 right-0 z-50 flex gap-1 p-2">
            {stories.map((_, index) => (
                <div key={index} className="flex-1 h-0.5 bg-white/30 rounded-full overflow-hidden backdrop-blur-sm">
                    <div
                        className="h-full bg-white transition-all duration-100 ease-linear"
                        style={{
                            width: index < currentStory ? '100%' : index === currentStory ? `${progress}%` : '0%'
                        }}
                    />
                </div>
            ))}
        </div>
    );
};

export default ProgressBars;

