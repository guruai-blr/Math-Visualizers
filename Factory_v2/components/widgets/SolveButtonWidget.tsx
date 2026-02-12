import React from 'react';
import { MathEngine } from '../../MathEngine';
import { StringVariableEntity } from '../../types';

interface SolveButtonWidgetProps {
    label: string;
    sourceParam: string;
    targetParam: string;
    engine: MathEngine;
}

export const SolveButtonWidget: React.FC<SolveButtonWidgetProps> = ({ label, sourceParam, targetParam, engine }) => {
    const handleSolve = () => {
        const entities = engine.getSnapshot();
        const source = entities.find(e => e.id === sourceParam) as StringVariableEntity;
        if (source) {
            engine.updateStringVariable(targetParam, source.value, 'set');
        }
    };

    return (
        <button 
            onClick={handleSolve}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 transition-all active:scale-95 flex items-center justify-center gap-2 group"
        >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="group-hover:rotate-12 transition-transform">
                <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
            {label}
        </button>
    );
};