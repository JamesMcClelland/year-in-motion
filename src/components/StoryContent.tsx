import { useEffect, useState } from 'react';
import type { Story } from './stories';

interface Props {
    story: Story;
    direction: 'next' | 'prev';
    mode?: 'enter' | 'exit';
    onPauseStart?: () => void;
    onPauseEnd?: () => void;
    divRef?: React.RefObject<HTMLDivElement | null>;
}

const StoryContent: React.FC<Props> = ({ story, direction, mode = 'enter', onPauseStart, onPauseEnd, divRef }) => {
    const cls = mode === 'enter'
        ? (direction === 'next' ? 'story-enter-next' : 'story-enter-prev')
        : (direction === 'next' ? 'story-exit-next' : 'story-exit-prev');

    // enter should be above exit
    const z = mode === 'enter' ? 'z-30' : 'z-20';

    const [mounted, setMounted] = useState(false);
    const ref = divRef;

    useEffect(() => {
        // tick to next frame so CSS transitions run from initial -> final
        const id = requestAnimationFrame(() => {
            setMounted(true);
        });
        return () => {
            cancelAnimationFrame(id);
            setMounted(false);
        };
    }, [story.id]);

    return (
        <div
            ref={ref}
            className={`absolute inset-0 ${cls} ${z} ${mounted ? 'mounted' : ''} ${story.bg}`}
            onMouseDown={onPauseStart}
            onMouseUp={onPauseEnd}
            onTouchStart={onPauseStart}
            onTouchEnd={onPauseEnd}
        >
            {story.content}
        </div>
    );
};

export default StoryContent;
