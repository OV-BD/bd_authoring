import { useState, useEffect, useCallback, useRef } from 'react';

export interface NodeInteraction {
    id: string;
    type: string;
    completed: boolean;
    data?: any;
}

export const useRulesTracking = (blocks: any[]) => {
    const [interactions, setInteractions] = useState<Record<string, NodeInteraction>>({});
    const [totalProgress, setTotalProgress] = useState(0);
    const [totalScore, setTotalScore] = useState(0);
    const [maxPossibleScore, setMaxPossibleScore] = useState(0);
    const scrollPositions = useRef<Record<string, boolean>>({});

    // Unified synchronization for block lifecycle (initialization & cleanup)
    useEffect(() => {
        if (!blocks) return;

        const next: Record<string, NodeInteraction> = {};
        let hasChanges = false;

        blocks.forEach(block => {
            if (interactions[block.id]) {
                next[block.id] = interactions[block.id];
            } else {
                next[block.id] = { id: block.id, type: block.type, completed: false };
                hasChanges = true;
            }
        });

        // Detect if any blocks were removed from the structure
        if (Object.keys(interactions).some(id => !next[id])) {
            hasChanges = true;
        }

        if (hasChanges) {
            setInteractions(next);
        }
    }, [blocks, interactions]);

    // Calculate total progress and score
    useEffect(() => {
        if (!blocks || blocks.length === 0) {
            setTotalProgress(0);
            setTotalScore(0);
            setMaxPossibleScore(0);
            return;
        }

        // Progress based on completed nodes
        const completedCount = Object.values(interactions).filter(i => i.completed).length;
        const progressPercentage = Math.round((completedCount / blocks.length) * 100);
        setTotalProgress(progressPercentage);

        // Score based on earned points in questions
        let currentScore = 0;
        let possibleScore = 0;

        blocks.forEach(block => {
            if (block.type.startsWith('question-')) {
                possibleScore += (block.content.points || 0);
                const interaction = interactions[block.id];
                if (interaction?.completed && interaction.data?.isCorrect) {
                    currentScore += (block.content.points || 0);
                }
            }
        });

        setTotalScore(currentScore);
        setMaxPossibleScore(possibleScore);
    }, [interactions, blocks]);

    const trackInstructionTrigger = useCallback((id: string, isCompleted: boolean = true, data?: any) => {
        setInteractions(prev => {
            if (prev[id]?.completed && !data) return prev; // Already completed, no new data

            return {
                ...prev,
                [id]: {
                    ...prev[id],
                    completed: isCompleted,
                    data: { ...prev[id]?.data, ...data }
                }
            };
        });
    }, []);

    // Specific handler for Accordions
    const trackAccordionTap = useCallback((nodeId: string, itemIndex: number, totalItems: number) => {
        setInteractions(prev => {
            const currentData = prev[nodeId]?.data || { expandedTabs: [] };
            const expandedTabs = new Set(currentData.expandedTabs);
            expandedTabs.add(itemIndex);

            const isCompleted = expandedTabs.size >= totalItems;

            return {
                ...prev,
                [nodeId]: {
                    ...prev[nodeId],
                    completed: isPassed(prev[nodeId]) || isCompleted,
                    data: { ...currentData, expandedTabs: Array.from(expandedTabs) }
                }
            };
        });
    }, []);

    function isPassed(node: NodeInteraction | undefined) {
        return node?.completed || false;
    }

    // Specific handler for Hotspots
    const trackHotspotClick = useCallback((nodeId: string, hotspotId: string, totalHotspots: number) => {
        setInteractions(prev => {
            const currentData = prev[nodeId]?.data || { clickedHotspots: [] };
            const clicked = new Set(currentData.clickedHotspots);
            clicked.add(hotspotId);

            const isCompleted = clicked.size >= totalHotspots;

            return {
                ...prev,
                [nodeId]: {
                    ...prev[nodeId],
                    completed: isPassed(prev[nodeId]) || isCompleted,
                    data: { ...currentData, clickedHotspots: Array.from(clicked) }
                }
            };
        });
    }, []);

    // Higher-Fidelity Viewport Tracking using IntersectionObserver
    useEffect(() => {
        if (!blocks || blocks.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id.replace('node-', '');
                    const block = blocks.find(b => b.id === id);

                    if (block && !interactions[id]?.completed) {
                        // Mark passive architectural nodes as complete upon arrival
                        if (['text', 'image', 'divider', 'table'].includes(block.type)) {
                            trackInstructionTrigger(id, true);
                        }
                    }
                }
            });
        }, {
            rootMargin: '-10% 0px -10% 0px', // Trigger once node is well within viewport
            threshold: 0.1
        });

        blocks.forEach(block => {
            const element = document.getElementById(`node-${block.id}`);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, [blocks, interactions, trackInstructionTrigger]);

    return {
        progress: totalProgress,
        score: totalScore,
        maxScore: maxPossibleScore,
        interactions,
        trackInstructionTrigger,
        trackAccordionTap,
        trackHotspotClick
    };
};
