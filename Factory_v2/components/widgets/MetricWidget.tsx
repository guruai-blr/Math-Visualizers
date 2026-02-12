import React from 'react';
import { MathEngine } from '../../MathEngine';

interface MetricWidgetProps {
    label: string;
    expression: string;
    unit?: string;
    condition?: string;
    engine: MathEngine;
}

export const MetricWidget: React.FC<MetricWidgetProps> = ({ label, expression, unit, condition, engine }) => {
    const showWidget = condition ? engine.evaluateCondition(condition) : true;
    if (!showWidget) return null;

    let result = engine.evaluate(expression);
    
    // Format numeric results to 2 decimal places if needed
    if (typeof result === 'number') {
        if (isNaN(result) || !isFinite(result)) result = '---';
        else result = Math.round(result * 100) / 100;
    } else if (!result || result === "Error") {
        result = '---';
    }

    return (
        <div className="flex justify-between items-center text-sm py-2.5 border-b border-slate-50 last:border-0 group">
            <span className="text-slate-500 group-hover:text-slate-700 transition-colors font-medium">{label}</span>
            <div className="flex items-center gap-1.5">
                <span className="font-mono font-bold text-indigo-600 bg-indigo-50/50 border border-indigo-100 px-2 py-0.5 rounded text-xs shadow-sm">
                    {result}
                </span>
                {unit && (
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                        {unit}
                    </span>
                )}
            </div>
        </div>
    );
};