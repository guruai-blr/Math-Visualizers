import React, { useEffect, useRef, useSyncExternalStore, useMemo } from 'react';
import { MathEngine } from '../MathEngine';
import { StringVariableEntity } from '../types';

interface FunctionPlotStageProps {
    engine: MathEngine;
}

export const FunctionPlotStage: React.FC<FunctionPlotStageProps> = ({ engine }) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const entities = useSyncExternalStore(engine.subscribe, engine.getSnapshot);
    const functionPlot = (window as any).functionPlot;

    const functionEntities = useMemo(() => 
        entities.filter(e => e.type === 'function' || (e.type === 'string_variable' && (e.id === 'eq' || e.id === 'user_eq'))),
    [entities]);

    const domains = useMemo(() => {
        if (functionEntities.length === 0) return { x: [-10, 10], y: [-10, 10] };
        
        const first = functionEntities[0];
        const expression = first.type === 'function' ? first.expression : (first as StringVariableEntity).value;
        
        try {
            const yPoints = [];
            for (let x = -10; x <= 10; x += 0.5) {
                const y = engine.evaluate(expression.replace(/x/g, `(${x})`));
                if (typeof y === 'number' && isFinite(y)) yPoints.push(y);
            }
            if (yPoints.length === 0) return { x: [-10, 10], y: [-10, 10] };

            let minY = Math.min(...yPoints, -2);
            let maxY = Math.max(...yPoints, 2);
            const pad = (maxY - minY) * 0.2;

            return { x: [-10, 10], y: [minY - pad, maxY + pad] };
        } catch (e) {
            return { x: [-10, 10], y: [-10, 10] };
        }
    }, [functionEntities, engine]);

    useEffect(() => {
        if (!rootRef.current || !functionPlot) return;

        const data = functionEntities.map(e => {
            const expression = e.type === 'function' ? e.expression : (e as StringVariableEntity).value;
            return {
                fn: expression.replace(/\^/g, '^'),
                color: (e as any).color || '#6366f1',
                graphType: 'polyline'
            };
        }).filter(d => d.fn);

        try {
            functionPlot({
                target: rootRef.current,
                width: rootRef.current.clientWidth,
                height: rootRef.current.clientHeight,
                grid: true,
                xAxis: { domain: domains.x },
                yAxis: { domain: domains.y },
                data: data
            });
        } catch (err) {}
    }, [functionEntities, functionPlot, domains]);

    return (
        <div className="w-full h-full bg-white flex items-center justify-center p-2 relative">
            <div ref={rootRef} className="w-full h-full" />
            <div className="absolute bottom-4 right-4 text-[9px] font-black text-slate-300 uppercase tracking-widest">Smart Scaling Enabled</div>
        </div>
    );
};