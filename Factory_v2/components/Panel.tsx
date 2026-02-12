import React, { useSyncExternalStore } from 'react';
import { MathEngine } from '../MathEngine';
import { Widget } from '../types';
import { WidgetRenderer } from './WidgetRenderer';

interface PanelProps {
    engine: MathEngine;
    widgets: Widget[];
}

export const Panel: React.FC<PanelProps> = ({ engine, widgets }) => {
    // Subscribe just to get re-renders on engine updates
    useSyncExternalStore(engine.subscribe, engine.getSnapshot);
    
    const { meta } = engine.blueprint;

    return (
        <div className="bg-white p-4 md:p-6 h-full flex flex-col overflow-y-auto no-scrollbar">
            <div className="mb-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-800">{meta.title}</h3>
                    <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded font-mono font-bold uppercase tracking-widest md:hidden">
                        Controls
                    </span>
                </div>
                <p className="text-xs md:text-sm text-slate-500 mt-1 leading-relaxed">{meta.description}</p>
            </div>
            
            <hr className="mb-4 border-slate-100" />

            <div className="flex-grow space-y-2">
                {widgets.map((widget, i) => (
                    <WidgetRenderer key={i} widget={widget} engine={engine} />
                ))}
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 hidden md:block opacity-40">
                <div className="flex items-center justify-center text-[10px] text-slate-400 font-mono tracking-widest uppercase">
                    Interactive Context Active
                </div>
            </div>
        </div>
    );
};