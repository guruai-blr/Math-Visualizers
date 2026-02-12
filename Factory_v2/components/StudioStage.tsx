import React, { useEffect, useRef, useSyncExternalStore, useMemo } from 'react';
import { MathEngine } from '../MathEngine';
import { StringVariableEntity, VariableEntity } from '../types';

interface StudioStageProps {
    engine: MathEngine;
}

export const StudioStage: React.FC<StudioStageProps> = ({ engine }) => {
    const entities = useSyncExternalStore(engine.subscribe, engine.getSnapshot);
    const plotRef = useRef<HTMLDivElement>(null);
    const functionPlot = (window as any).functionPlot;

    const eqVar = entities.find(e => e.id === 'active_eq') as StringVariableEntity;
    const inputXVar = entities.find(e => e.id === 'input_x') as VariableEntity;
    
    const rawEq = (eqVar?.value || '').trim();
    const inputX = inputXVar ? inputXVar.value : 0;

    // Smart Scaling Logic
    const domains = useMemo(() => {
        if (!rawEq) return { x: [-10, 10], y: [-10, 10] };
        
        try {
            const xPoints = [];
            const yPoints = [];
            const startX = Math.min(-5, inputX - 5);
            const endX = Math.max(5, inputX + 5);
            const step = (endX - startX) / 40;

            for (let i = 0; i <= 40; i++) {
                const x = startX + i * step;
                const y = engine.evaluate(rawEq.replace(/x/g, `(${x})`));
                if (typeof y === 'number' && isFinite(y)) {
                    xPoints.push(x);
                    yPoints.push(y);
                }
            }

            // Ensure origin is considered
            yPoints.push(0);
            xPoints.push(0);
            
            // Calculate bounds with padding
            let minY = Math.min(...yPoints);
            let maxY = Math.max(...yPoints);
            
            // Avoid extreme scales for vertical lines or constants
            if (maxY - minY < 1) { minY -= 5; maxY += 5; }
            
            const paddingY = (maxY - minY) * 0.15;
            
            return {
                x: [startX, endX],
                y: [minY - paddingY, maxY + paddingY]
            };
        } catch (e) {
            return { x: [-10, 10], y: [-10, 10] };
        }
    }, [rawEq, inputX, engine]);

    useEffect(() => {
        if (!plotRef.current || !functionPlot || !rawEq) return;
        try {
            functionPlot({
                target: plotRef.current,
                width: plotRef.current.clientWidth,
                height: 480,
                grid: false,
                xAxis: { 
                    domain: domains.x,
                    label: 'x - axis'
                },
                yAxis: { 
                    domain: domains.y,
                    label: 'y - axis'
                },
                data: [{
                    fn: rawEq.replace(/\^/g, '^'),
                    color: '#6366f1',
                    graphType: 'polyline',
                    sampler: 'builtIn'
                }, {
                    points: [[inputX, engine.evaluate(rawEq.replace(/x/g, `(${inputX})`))]],
                    fnType: 'points',
                    graphType: 'scatter',
                    color: '#f43f5e'
                }]
            });
        } catch (e) {}
    }, [rawEq, inputX, functionPlot, domains, engine]);

    const yValue = rawEq ? engine.evaluate(rawEq.replace(/x/g, `(${inputX})`)) : 0;

    return (
        <div className="w-full h-full bg-slate-50 flex flex-col overflow-hidden">
            <style dangerouslySetInnerHTML={{ __html: `
                /* Make the primary axes bold */
                .function-plot .origin.axis line,
                .function-plot .origin.axis path {
                    stroke-width: 3px !important;
                    stroke: #475569 !important;
                    opacity: 1 !important;
                }
                /* Secondary axes / domain lines */
                .function-plot .axis path, 
                .function-plot .axis line {
                    stroke-width: 1.5px;
                    stroke: #94a3b8;
                }
                .function-plot .axis text {
                    font-weight: 700 !important;
                    font-family: ui-monospace, monospace !important;
                    fill: #64748b !important;
                    font-size: 10px;
                }
                .function-plot .axis-label {
                    font-weight: 900 !important;
                    text-transform: uppercase !important;
                    letter-spacing: 0.15em !important;
                    fill: #1e293b !important;
                    font-size: 11px;
                }
                .function-plot circle {
                    stroke-width: 3px !important;
                    stroke: white !important;
                }
            ` }} />

            <div className="flex-grow bg-white border-b border-slate-200 relative shadow-sm min-h-[400px]">
                <div ref={plotRef} className="w-full h-full" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] z-10">
                    Smart-Scaled View
                </div>
            </div>

            <div className="shrink-0 bg-white p-8 border-t border-slate-100 flex items-center justify-center gap-16 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.05)]">
                <div className="flex flex-col items-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Input x</span>
                    <span className="text-4xl font-mono font-black text-slate-800 tracking-tighter">{inputX}</span>
                </div>
                <div className="h-12 w-px bg-slate-100 hidden md:block"></div>
                <div className="flex flex-col items-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Result f(x)</span>
                    <span className="text-4xl font-mono font-black text-indigo-600 tracking-tighter">
                        {typeof yValue === 'number' ? yValue.toFixed(2) : '---'}
                    </span>
                </div>
            </div>
        </div>
    );
};