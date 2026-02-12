import React, { useSyncExternalStore } from 'react';
import { MathEngine } from '../MathEngine';
import { VariableEntity } from '../types';

export const DotGridStage: React.FC<{ engine: MathEngine }> = ({ engine }) => {
    useSyncExternalStore(engine.subscribe, engine.getSnapshot);
    const nVar = engine.getEntity('n') as VariableEntity;
    const n = nVar?.value || 1;

    const dots = [];
    const step = 30;
    for (let row = 0; row < 12; row++) {
        for (let col = 0; col < 12; col++) {
            const isActive = row < n && col < n;
            dots.push(
                <circle 
                    key={`${row}-${col}`}
                    cx={50 + col * step}
                    cy={50 + row * step}
                    r={isActive ? 6 : 2}
                    fill={isActive ? '#3b82f6' : '#cbd5e1'}
                    className="transition-all duration-300"
                />
            );
        }
    }

    return (
        <div className="w-full h-full bg-slate-50 flex items-center justify-center p-8">
            <svg viewBox="0 0 450 450" className="drop-shadow-sm">
                <rect x="40" y="40" width={n * step + 20} height={n * step + 20} rx="10" fill="#3b82f611" className="transition-all duration-300" />
                {dots}
                <text x="50" y="420" fontSize="20" fontWeight="900" fill="#1e293b" className="font-mono uppercase tracking-tighter">
                    {n} x {n} = {n*n} Dots
                </text>
            </svg>
        </div>
    );
};