import React from 'react';
import { MathEngine } from '../../MathEngine';

interface TextWidgetProps {
    content: string;
    style?: 'normal' | 'instruction' | 'success' | 'warning';
    condition?: string;
    engine: MathEngine;
}

export const TextWidget: React.FC<TextWidgetProps> = ({ content, style, condition, engine }) => {
    const showWidget = condition ? engine.evaluateCondition(condition) : true;
    if (!showWidget) return null;

    let className = "text-sm text-slate-600 mb-2";
    if (style === 'instruction') className = "text-sm font-medium text-slate-700 bg-slate-50 p-3 rounded-md border border-slate-100 mb-4";
    if (style === 'success') className = "text-sm font-bold text-emerald-700 bg-emerald-50 p-3 rounded-md border border-emerald-100 mb-4";
    if (style === 'warning') className = "text-sm font-medium text-amber-800 bg-amber-50 p-3 rounded-md border border-amber-100 mb-4";
    
    return <div className={className}>{engine.evaluate(content)}</div>;
};