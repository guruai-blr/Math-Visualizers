import React from 'react';
import { MathEngine } from '../../MathEngine';
import { VariableEntity } from '../../types';

interface InputWidgetProps {
    label: string;
    targetParam: string;
    engine: MathEngine;
}

export const InputWidget: React.FC<InputWidgetProps> = ({ label, targetParam, engine }) => {
    const entities = engine.getSnapshot();
    const targetVar = entities.find(e => e.id === targetParam) as VariableEntity;
    const val = targetVar ? targetVar.value : 0;

    return (
        <div className="mb-4">
            <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">
                {label}
            </label>
            <input 
                type="number"
                value={val}
                onChange={(e) => {
                    const rawValue = e.target.value;
                    if (rawValue === '' || rawValue === '-') {
                        engine.updateVariable(targetParam, 0);
                        return;
                    }
                    const parsedValue = parseFloat(rawValue);
                    if (!isNaN(parsedValue)) {
                        engine.updateVariable(targetParam, parsedValue);
                    }
                }}
                className="block w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
        </div>
    );
};