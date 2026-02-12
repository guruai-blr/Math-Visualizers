import React from 'react';
import { MathEngine } from '../../MathEngine';
import { VariableEntity } from '../../types';

interface ButtonGroupWidgetProps {
    targetParam: string;
    options: { label: string; value: number }[];
    engine: MathEngine;
}

export const ButtonGroupWidget: React.FC<ButtonGroupWidgetProps> = ({ targetParam, options, engine }) => {
    const entities = engine.getSnapshot();
    const targetVar = entities.find(e => e.id === targetParam) as VariableEntity;
    const currentValue = targetVar ? targetVar.value : options[0]?.value || 0;

    return (
        <div className="grid grid-cols-3 gap-2 mb-4 bg-slate-100/50 p-1.5 rounded-xl border border-slate-200/50">
            {options.map(opt => (
                <button
                    key={opt.value}
                    onClick={() => engine.updateVariable(targetParam, opt.value)}
                    className={`px-3 py-2 rounded-lg text-xs font-bold transition-all duration-200 transform focus:outline-none ${
                        currentValue === opt.value
                        ? 'bg-white text-indigo-600 shadow-md scale-[1.02] border border-indigo-100'
                        : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
                    }`}
                >
                    {opt.label}
                </button>
            ))}
        </div>
    );
};