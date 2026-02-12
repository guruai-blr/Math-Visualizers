import React from 'react';
import { MathEngine } from '../../MathEngine';
import { VariableEntity } from '../../types';

interface SliderWidgetProps {
    label: string;
    min: number;
    max: number;
    step: number;
    targetParam: string;
    engine: MathEngine;
}

export const SliderWidget: React.FC<SliderWidgetProps> = ({ label, min, max, step, targetParam, engine }) => {
    const entities = engine.getSnapshot();
    const targetVar = entities.find(e => e.id === targetParam) as VariableEntity;
    const val = targetVar ? targetVar.value : min;

    return (
        <div className="mb-4">
            <div className="flex justify-between text-[11px] font-black text-slate-700 mb-1.5 uppercase tracking-widest">
                <span>{label}</span>
                <span className="font-mono text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100 shadow-sm">{val}</span>
            </div>
            <input 
                type="range"
                min={min} max={max} step={step}
                value={val}
                onChange={(e) => engine.updateVariable(targetParam, parseFloat(e.target.value))}
                className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 hover:accent-indigo-700 transition-all border border-slate-300 shadow-inner"
            />
        </div>
    );
};