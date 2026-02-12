import React, { useSyncExternalStore } from 'react';
import { MathEngine } from '../MathEngine';
import { VariableEntity } from '../types';

export const PatternStage: React.FC<{ engine: MathEngine }> = ({ engine }) => {
    useSyncExternalStore(engine.subscribe, engine.getSnapshot);
    const xVar = engine.getEntity('x') as VariableEntity;
    const x = xVar?.value || 1;

    // FIX: Changed component to React.FC to correctly handle the 'key' prop in lists.
    const Matchstick: React.FC<{ x1: number, y1: number, x2: number, y2: number }> = ({ x1, y1, x2, y2 }) => (
        <g className="animate-slideInLeft">
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#92400e" strokeWidth="6" strokeLinecap="round" />
            <circle cx={x2} cy={y2} r="4" fill="#ef4444" />
        </g>
    );

    const renderPattern = () => {
        const matches = [];
        const size = 60;
        const startX = 50;
        const startY = 150;

        for (let i = 0; i < x; i++) {
            const ox = startX + i * size;
            // Left (only for first shape)
            if (i === 0) matches.push(<Matchstick key={`l-${i}`} x1={ox} y1={startY} x2={ox} y2={startY + size} />);
            // Top
            matches.push(<Matchstick key={`t-${i}`} x1={ox} y1={startY} x2={ox + size} y2={startY} />);
            // Bottom
            matches.push(<Matchstick key={`b-${i}`} x1={ox} y1={startY + size} x2={ox + size} y2={startY + size} />);
            // Right
            matches.push(<Matchstick key={`r-${i}`} x1={ox + size} y1={startY} x2={ox + size} y2={startY + size} />);
        }
        return matches;
    };

    return (
        <div className="w-full h-full bg-slate-50 flex items-center justify-center p-8 overflow-x-auto">
            <svg viewBox="0 0 800 400" className="min-w-[800px] drop-shadow-xl">
                {renderPattern()}
                <text x="50" y="280" fontSize="24" fontWeight="black" fill="#1e293b" className="font-mono">
                    Pattern {x}: {3 * x + 1} sticks
                </text>
            </svg>
        </div>
    );
};