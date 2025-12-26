import React from 'react';

export interface Story {
    id: number;
    bg: string;
    accent?: string;
    content: React.ReactNode;
}

export const stories: Story[] = [
    {
        id: 1,
        bg: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
        accent: '#ff3366',
        content: (
            <div className="relative w-full h-full flex items-center justify-center">
                <div className="absolute top-0 left-0 w-full h-full opacity-10">
                    <div className="absolute top-1/4 left-1/4 w-64 h-64 border-2 border-white rotate-45 animate-spin-slow" />
                    <div className="absolute bottom-1/4 right-1/4 w-48 h-48 border-2 border-white -rotate-12 animate-pulse" />
                </div>
                <div className="z-10 text-center px-8">
                    <h1 className="text-7xl font-black mb-4 tracking-tighter text-white uppercase" style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}>
                        RAW
                    </h1>
                    <p className="text-sm tracking-widest text-gray-400 uppercase" style={{ fontFamily: 'Courier New, monospace' }}>
                        Unfiltered moments
                    </p>
                </div>
            </div>
        )
    },
    {
        id: 2,
        bg: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
        accent: '#000000',
        content: (
            <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    {[...Array(20)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-2 bg-black"
                            style={{
                                height: `${Math.random() * 100}%`,
                                left: `${i * 5}%`,
                                bottom: 0,
                                animationDelay: `${i * 0.1}s`
                            }}
                        />
                    ))}
                </div>
                <div className="z-10 text-center px-8">
                    <div className="text-9xl mb-4 animate-bounce" style={{ fontFamily: 'Georgia, serif' }}>
                        ✦
                    </div>
                    <h2 className="text-5xl font-light tracking-wide text-black mb-2" style={{ fontFamily: 'Didot, "Bodoni MT", serif' }}>
                        LUXURY
                    </h2>
                    <p className="text-xs tracking-widest text-black opacity-60">
                        IN THE DETAILS
                    </p>
                </div>
            </div>
        )
    },
    {
        id: 3,
        bg: 'linear-gradient(135deg, #00ff88 0%, #00cc6a 100%)',
        accent: '#1a1a1a',
        content: (
            <div className="relative w-full h-full flex items-center justify-center">
                <div className="absolute inset-0 opacity-30">
                    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="black" strokeWidth="1"/>
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                </div>
                <div className="z-10 text-center px-8">
                    <h2 className="text-6xl font-black mb-6 text-black tracking-tight" style={{ fontFamily: 'Arial Black, sans-serif', textShadow: '4px 4px 0px rgba(0,0,0,0.2)' }}>
                        ELECTRIC
                    </h2>
                    <div className="flex justify-center gap-2">
                        {[...Array(5)].map((_, i) => (
                            <div
                                key={i}
                                className="w-3 h-12 bg-black"
                                style={{
                                    animation: `pulse 0.8s ease-in-out infinite`,
                                    animationDelay: `${i * 0.1}s`
                                }}
                            />
                        ))}
                    </div>
                </div>
            </div>
        )
    },
    {
        id: 4,
        bg: 'linear-gradient(135deg, #ff006e 0%, #8338ec 100%)',
        accent: '#ffffff',
        content: (
            <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    {[...Array(8)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute bg-white opacity-10 rounded-full"
                            style={{
                                width: `${100 + i * 50}px`,
                                height: `${100 + i * 50}px`,
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                animation: `ripple ${3 + i * 0.5}s ease-out infinite`,
                                animationDelay: `${i * 0.3}s`
                            }}
                        />
                    ))}
                </div>
                <div className="z-10 text-center px-8">
                    <h2 className="text-7xl font-thin mb-4 text-white italic" style={{ fontFamily: 'Baskerville, "Palatino Linotype", serif' }}>
                        Euphoria
                    </h2>
                    <p className="text-sm tracking-widest text-white opacity-80 uppercase" style={{ fontFamily: 'Verdana, sans-serif' }}>
                        Pure sensation
                    </p>
                </div>
            </div>
        )
    },
    {
        id: 5,
        bg: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%)',
        accent: '#ffffff',
        content: (
            <div className="relative w-full h-full flex items-center justify-center">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white transform -translate-y-1/2" />
                    <div className="absolute top-0 left-1/2 w-0.5 h-full bg-white transform -translate-x-1/2" />
                    <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full" />
                    <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-white rounded-full" />
                </div>
                <div className="z-10 text-center px-8">
                    <h2 className="text-8xl font-black mb-4 text-white" style={{ fontFamily: 'Futura, "Century Gothic", sans-serif', letterSpacing: '-0.05em' }}>
                        VOID
                    </h2>
                    <div className="w-32 h-0.5 bg-white mx-auto" />
                </div>
            </div>
        )
    },
    {
        id: 6,
        bg: 'linear-gradient(135deg, #f72585 0%, #7209b7 50%, #3a0ca3 100%)',
        accent: '#ffffff',
        content: (
            <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    {[...Array(15)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute bg-white opacity-20"
                            style={{
                                width: `${Math.random() * 200 + 50}px`,
                                height: '2px',
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                transform: `rotate(${Math.random() * 360}deg)`,
                                animation: `float ${Math.random() * 10 + 5}s linear infinite`,
                                animationDelay: `${Math.random() * 5}s`
                            }}
                        />
                    ))}
                </div>
                <div className="z-10 text-center px-8">
                    <h2 className="text-6xl font-black mb-6 text-white tracking-wider" style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}>
                        FINALE
                    </h2>
                    <p className="text-lg font-light text-white opacity-90" style={{ fontFamily: 'Garamond, "Times New Roman", serif' }}>
                        Every ending is a beginning
                    </p>
                </div>
            </div>
        )
    }
];

export default stories;

