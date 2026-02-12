import React, { useSyncExternalStore } from 'react';
import { MathEngine } from '../MathEngine';
import { VariableEntity } from '../types';

export const SieveStage: React.FC<{ engine: MathEngine }> = ({ engine }) => {
    useSyncExternalStore(engine.subscribe, engine.getSnapshot);
    const stepVar = engine.getEntity('step') as VariableEntity;
    const step = stepVar?.value || 0;

    const numbers = Array.from({ length: 100 }, (_, i) => i + 1);

    const getStatus = (n: number) => {
        if (n === 1) return 'ignored';
        
        const primesToTest = [2, 3, 5, 7].slice(0, step - 1);
        for (const p of primesToTest) {
            if (n > p && n % p === 0) return `culled-${p}`;
        }
        
        // Highlight active prime
        const activePrime = [2, 3, 5, 7][step - 1];
        if (n === activePrime) return 'active';
        
        return 'none';
    };

    const colors: Record<string, string> = {
        'culled-2': 'bg-slate-200 text-slate-400 scale-90',
        'culled-3': 'bg-slate-300 text-slate-400 scale-90',
        'culled-5': 'bg-slate-300 text-slate-400 scale-90',
        'culled-7': 'bg-slate-300 text-slate-400 scale-90',
        'active': 'bg-indigo-600 text-white font-black scale-110 shadow-lg ring-4 ring-indigo-200',
        'ignored': 'bg-slate-100 text-slate-300 opacity-30',
        'none': 'bg-white text-slate-700 border border-slate-100 hover:bg-indigo-50'
    };

    return (
        <div className="w-full h-full bg-slate-50 p-6 overflow-hidden flex flex-col">
            <div className="grid grid-cols-10 gap-1.5 w-full max-w-md mx-auto my-auto">
                {numbers.map(n => {
                    const status = getStatus(n);
                    return (
                        <div 
                            key={n} 
                            className={`aspect-square rounded-md flex items-center justify-center text-[10px] md:text-xs font-bold transition-all duration-500 ${colors[status] || colors.none}`}
                        >
                            {n}
                        </div>
                    );
                })}
            </div>
            <div className="mt-4 p-4 bg-white/50 backdrop-blur rounded-xl border border-slate-100 flex justify-around">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-indigo-600"></div><span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active Prime</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-slate-200"></div><span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Composite</span></div>
            </div>
        </div>
    );
};