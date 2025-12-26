import { useState, useEffect, useCallback, useRef } from 'react';
import {
    StoryContent,
    ProgressBars,
    ClickAreas,
    ShareButton,
    StoryCounter
} from './components';

import { runOnFile } from './metrics';
import type { Metrics } from './metrics';
import metricStories from "./components/metric-stories.tsx";
import FitnessSplash from "./components/FitnessSplash.tsx";
import {captureAndDownload, captureAndShare} from "./share-helper.ts";
import DownloadButton from "./components/DownloadButton.tsx";
import type { Story } from './components/stories';

export default function YearSummary() {
    const captureRef = useRef<HTMLDivElement | null>(null);

    const [currentStory, setCurrentStory] = useState(0);
    const [progress, setProgress] = useState(0);
    const [isPaused, setIsPaused] = useState(true);
    const [direction, setDirection] = useState<'next' | 'prev'>('next');

    // New: metrics state loaded from user's CSV file
    const [metrics, setMetrics] = useState<Metrics | null>(null);
    const [, setLoadingMetrics] = useState(false);
    const [slides, setSlides] = useState<Story[]>([]);
    const [metricsError, setMetricsError] = useState<string | undefined>(undefined);
    const [, setSelectedFileName] = useState<string | null>(null);

    const goTo = useCallback((index: number, dir: 'next' | 'prev') => {
        console.log(`Going to story ${index} (${dir})`);
        setDirection(dir);
        setCurrentStory(index);
        setProgress(0);
    }, []);

    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    if (currentStory < slides.length - 1) {
                        goTo(currentStory + 1, 'next');
                        return 0;
                    }
                    return 100;
                }
                return prev + 0.5;
            });
        }, 40);

        return () => clearInterval(interval);
    }, [currentStory, isPaused, goTo, slides.length]);

    const handleAreaClick = (side: 'left' | 'right') => {
        if (side === 'left' && currentStory > 0) {
            goTo(currentStory - 1, 'prev');
        } else if (side === 'right' && currentStory < slides.length - 1) {
            goTo(currentStory + 1, 'next');
        }
    };


    // File picker handlers
    const onFileSelected = async (file?: File | null) => {
        console.log('File selected:', file);
        if (!file) return;
        setMetricsError(undefined);
        setSelectedFileName(file.name);
        setLoadingMetrics(true);
        try {
            const result = await runOnFile(file, {year :2025});
            // runOnFile returns { metrics, activities }
            setMetrics(result.metrics ?? result);
            setSlides(metricStories(result.metrics ?? result));
            setIsPaused(false);
        } catch (err) {
            if (err instanceof Error) setMetricsError(err.message);
            else setMetricsError(String(err ?? 'Unknown error'));
         } finally {
             setLoadingMetrics(false);
         }
    };

    // Render splash if metrics not loaded
    if (!metrics) {
        return (
            <div>
            <FitnessSplash
                onFileSelected={onFileSelected}
                metricsError={metricsError}
            />
            </div>
        );
    }
    return (
        <div className="fixed inset-0 overflow-hidden bg-black" style={{ fontFamily: 'system-ui, sans-serif' }}>
            {captureRef && <StoryContent
                divRef={captureRef}
                key={currentStory}
                story={slides[currentStory]}
                direction={direction}
                mode="enter"
                onPauseStart={() => setIsPaused(true)}
                onPauseEnd={() => setIsPaused(false)}
            />}

            {/* Progress bars */}
            <ProgressBars stories={slides} currentStory={currentStory} progress={progress} />

            {/* Click areas */}
            <ClickAreas onLeft={() => handleAreaClick('left')} onRight={() => handleAreaClick('right')} />

            {/* Share button */}
            <ShareButton accent={slides[currentStory].accent}
                         onShare={async () => {
                             console.log('Share button clicked');
                             if (!captureRef.current) return;
                             await captureAndShare(captureRef.current, {
                                 title: "My Year in Sport",
                                 text: "Unofficial Strava Year in Review"
                             });
                         }}/>

            <DownloadButton
                accent={slides[currentStory].accent}
                onDownload={async () => {
                    console.log('Download button clicked');
                    if (!captureRef.current) return;
                    await captureAndDownload(captureRef.current, 'year-in-sport.png');
                }}/>

            {/* Story counter */}
            <StoryCounter current={currentStory + 1} total={slides.length} accent={slides[currentStory].accent} />
        </div>
    );
}