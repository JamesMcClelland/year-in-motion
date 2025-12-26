import React from 'react';

interface Props {
    onLeft: () => void;
    onRight: () => void;
}

const ClickAreas: React.FC<Props> = ({ onLeft, onRight }) => {
    return (
        <div className="absolute inset-0 z-40 flex">
            <button
                onClick={onLeft}
                className="flex-1 focus:outline-none active:bg-black/5 transition-colors"
                aria-label="Previous story"
            />
            <button
                onClick={onRight}
                className="flex-1 focus:outline-none active:bg-black/5 transition-colors"
                aria-label="Next story"
            />
        </div>
    );
};

export default ClickAreas;

