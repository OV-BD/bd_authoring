import { useState, useEffect } from 'react';

interface MousePoint {
    x: number;
    y: number;
    timestamp: number;
}

export const useHeatmap = (enabled: boolean = true) => {
    const [points, setPoints] = useState<MousePoint[]>([]);

    useEffect(() => {
        if (!enabled) return;

        const handleMouseMove = (e: MouseEvent) => {
            setPoints(prev => [...prev.slice(-1000), { // Limit to last 1000 points
                x: e.clientX,
                y: e.clientY,
                timestamp: Date.now()
            }]);
        };

        const handleClick = (e: MouseEvent) => {
            // Logic for clicks could be different
            console.log('User click caught at:', e.clientX, e.clientY);
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('click', handleClick);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('click', handleClick);
        };
    }, [enabled]);

    return { points };
};
