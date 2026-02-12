import React, { useState, useEffect } from 'react';
import { MathEngine } from '../../MathEngine';
import { StringVariableEntity } from '../../types';

interface TextInputWidgetProps {
    id: string;
    label: string;
    targetParam: string;
    engine: MathEngine;
}

export const TextInputWidget: React.FC<TextInputWidgetProps> = ({ label, targetParam, engine }) => {
    const entities = engine.getSnapshot();
    const targetVar = entities.find(e => e.id === targetParam) as StringVariableEntity;
    const val = targetVar ? targetVar.value : '';
    
    const [isValid, setIsValid] = useState(true);

    useEffect(() => {
        if (!val.trim()) {
            setIsValid(true);
            return;
        }
        try {
            // Test if the current string can be parsed at least partially
            const test = engine.evaluate(val.replace(/x/g, '1'));
            setIsValid(test !== "Error");
        } catch (e) {
            setIsValid(false);
        }
    }, [val, engine]);

    return (
        <div className="relative mb-2">
            <div className="flex items-center justify-between mb-1 px-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
                {!isValid && val.length > 0 && (
                    <span className="text-[10px] font-black text-rose-500 uppercase tracking-tighter animate-pulse">Invalid Syntax</span>
                )}
            </div>
            <div className="relative group">
                <input
                    type="text"
                    value={val}
                    onChange={(e) => engine.updateStringVariable(targetParam, e.target.value, 'set')}
                    className={`w-full px-4 py-3 bg-white border rounded-xl text-sm font-mono shadow-sm focus:outline-none transition-all ${
                        isValid 
                        ? 'border-slate-200 text-slate-700 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500' 
                        : 'border-rose-200 text-rose-600 bg-rose-50/30 focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500'
                    }`}
                    aria-label={label}
                    placeholder="e.g. sin(x) * 2"
                    autoCapitalize="off"
                    autoCorrect="off"
                />
            </div>
        </div>
    );
};