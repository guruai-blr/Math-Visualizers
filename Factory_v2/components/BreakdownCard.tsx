
import React from 'react';
import { MathEngine } from '../MathEngine';
import { Widget } from '../types';
import { WidgetRenderer } from './WidgetRenderer';

interface BreakdownCardProps {
    engine: MathEngine;
    widget: Widget;
}

export const BreakdownCard: React.FC<BreakdownCardProps> = ({ engine, widget }) => {
    if (widget.type !== 'group') return null;

    return (
        <div className="mt-4 bg-white rounded-xl shadow-lg border border-slate-200 animate-fadeIn">
            <div className="p-4 border-b border-slate-200">
                <h3 className="text-sm font-bold text-slate-700">{widget.label}</h3>
            </div>
            <div className="p-4 bg-slate-50/50">
                {widget.children.map((child, i) => (
                    <WidgetRenderer key={i} widget={child} engine={engine} />
                ))}
            </div>
        </div>
    );
};