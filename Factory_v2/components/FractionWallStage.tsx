import React, { useEffect, useSyncExternalStore } from 'react';
import { MathEngine } from '../MathEngine';
import { StringVariableEntity, VariableEntity } from '../types';

// Data for the fraction wall
const fractions = [
    { d: 1, c: 'bg-red-500' }, { d: 2, c: 'bg-orange-500' }, { d: 3, c: 'bg-yellow-500' },
    { d: 4, c: 'bg-lime-500' }, { d: 5, c: 'bg-green-500' }, { d: 6, c: 'bg-teal-500' },
    { d: 8, c: 'bg-cyan-500' }, { d: 10, c: 'bg-blue-500' }, { d: 12, c: 'bg-indigo-500' },
];

export const FractionWallStage: React.FC<{ engine: MathEngine }> = ({ engine }) => {
    // The engine is now the single source of truth. We subscribe to its updates.
    const entities = useSyncExternalStore(engine.subscribe, engine.getSnapshot);
    const selectionEntity = entities.find(e => e.id === 'selection') as StringVariableEntity;
    const selectionString = selectionEntity?.value || '';

    // Parse the selection string from the engine into an array for calculation
    const selectionArray = selectionString ? selectionString.split(' + ') : [];
    const totalSum = selectionArray.reduce((acc, f) => {
        const parts = f.split('/');
        if (parts.length === 2) {
            const denominator = parseInt(parts[1]);
            if (!isNaN(denominator) && denominator !== 0) {
                return acc + (1 / denominator);
            }
        }
        return acc;
    }, 0);

    // This effect syncs the calculated sum back to the engine, only if it has changed.
    useEffect(() => {
        const sumVar = engine.getEntity('sum') as VariableEntity;
        const newSum = parseFloat(totalSum.toFixed(4));
        if (sumVar && sumVar.value !== newSum) {
            engine.updateVariable('sum', newSum);
        }
    }, [totalSum, engine]);

    const addFraction = (fraction: string) => {
        const currentSelection = selectionEntity?.value || '';
        const newSelection = currentSelection ? `${currentSelection} + ${fraction}` : fraction;
        engine.updateStringVariable('selection', newSelection, 'set');
    };
    
    const clearSelection = () => {
        engine.updateStringVariable('selection', '', 'set');
    };

    return (
        <div className="w-full h-full bg-slate-50 p-4 md:p-6 overflow-y-auto flex flex-col items-center gap-4 font-sans">
            {/* Sum Visualizer */}
            <div className="w-full max-w-2xl bg-white rounded-lg shadow-inner border p-2 space-y-2">
                 <div className="flex justify-between items-center px-2">
                     <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Current Sum</span>
                     <span className="text-sm font-mono font-bold text-indigo-600">{totalSum.toFixed(4)}</span>
                 </div>
                 <div className="w-full h-8 bg-slate-200 rounded flex overflow-hidden">
                    <div className="bg-indigo-500 h-full transition-all duration-300" style={{ width: `${Math.min(totalSum, 1) * 100}%` }}></div>
                 </div>
            </div>

            {/* Fraction Wall */}
            <div className="w-full max-w-2xl space-y-1.5">
                {fractions.map(({ d, c }) => (
                    <div key={d} className="flex gap-1.5">
                        {Array.from({ length: d }).map((_, i) => (
                            <button
                                key={i}
                                onClick={() => addFraction(`1/${d}`)}
                                className={`flex-1 h-9 rounded text-white font-bold text-xs flex items-center justify-center transition-all duration-150 transform shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-800 ${c}`}
                            >
                                {`1/${d}`}
                            </button>
                        ))}
                    </div>
                ))}
            </div>
            
            <button 
                onClick={clearSelection}
                className="mt-4 px-8 py-2.5 bg-slate-700 hover:bg-slate-800 text-white font-semibold rounded-lg text-sm transition-colors shadow-lg"
            >
                Clear Selection
            </button>
        </div>
    );
};