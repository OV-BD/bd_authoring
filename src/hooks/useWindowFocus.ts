import { useState, useEffect } from 'react';

export const useWindowFocus = () => {
    const [isFocused, setIsFocused] = useState(true);
    const [activeTime, setActiveTime] = useState(0);

    useEffect(() => {
        let interval: NodeJS.Timeout;

        const handleFocus = () => setIsFocused(true);
        const handleBlur = () => setIsFocused(false);

        window.addEventListener('focus', handleFocus);
        window.addEventListener('blur', handleBlur);

        if (isFocused) {
            interval = setInterval(() => {
                setActiveTime(prev => prev + 1);
            }, 1000);
        }

        return () => {
            window.removeEventListener('focus', handleFocus);
            window.removeEventListener('blur', handleBlur);
            if (interval) clearInterval(interval);
        };
    }, [isFocused]);

    return { isFocused, activeTime };
};
