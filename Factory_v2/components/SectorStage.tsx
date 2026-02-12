import React, { useSyncExternalStore } from 'react';
import { MathEngine } from '../MathEngine';
import { VariableEntity } from '../types';

interface SectorStageProps {
    engine: MathEngine;
}

export const SectorStage: React.FC<SectorStageProps> = ({ engine }) => {
    const entities = useSyncExternalStore(engine.subscribe, engine.getSnapshot);
    
    const radiusVar = entities.find(e => e.id === 'radius') as VariableEntity;
    const thetaVar = entities.find(e => e.id === 'theta') as VariableEntity;
    
    const r = (radiusVar?.value || 5) * 20; // scale for visualization
    const theta = thetaVar?.value || 0;
    
    const center = { x: 250, y: 250 };
    
    // Calculate path for SVG sector
    const startAngle = 0;
    const endAngle = (theta * Math.PI) / 180;
    
    const x1 = center.x + r * Math.cos(startAngle);
    const y1 = center.y + r * Math.sin(startAngle);
    const x2 = center.x + r * Math.cos(endAngle);
    const y2 = center.y + r * Math.sin(endAngle);
    
    const largeArcFlag = theta > 180 ? 1 : 0;
    
    const d = theta >= 360 
        ? `M ${center.x - r} ${center.y} a ${r} ${r} 0 1 0 ${r * 2} 0 a ${r} ${r} 0 1 0 ${-r * 2} 0`
        : `M ${center.x} ${center.y} L ${x1} ${y1} A ${r} ${r} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;

    return (
        <div className="w-full h-full bg-slate-50 flex items-center justify-center">
            <svg viewBox="0 0 500 500" className="w-full h-full drop-shadow-2xl">
                {/* Background Full Circle */}
                <circle cx={center.x} cy={center.y} r={r} fill="white" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="4 2" />
                
                {/* Pizza Crust effect */}
                <circle cx={center.x} cy={center.y} r={r + 4} fill="none" stroke="#fde68a" strokeWidth="4" className="opacity-40" />

                {/* The Sector */}
                <path d={d} fill="#f59e0b" fillOpacity="0.2" stroke="#f59e0b" strokeWidth="3" strokeLinejoin="round" />
                
                {/* Angle Marker */}
                {theta > 5 && (
                    <path d={`M ${center.x} ${center.y} L ${center.x + 30} ${center.y} A 30 30 0 ${largeArcFlag} 1 ${center.x + 30 * Math.cos(endAngle)} ${center.y + 30 * Math.sin(endAngle)} Z`} fill="#f59e0b" fillOpacity="0.4" />
                )}

                {/* Origin */}
                <circle cx={center.x} cy={center.y} r="4" fill="#1e293b" />
                
                {/* Labels */}
                <text x={center.x + r/2} y={center.y + 20} fontSize="14" fontWeight="black" fill="#d97706" className="font-mono">r = {radiusVar?.value}</text>
            </svg>
            
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur px-6 py-2 rounded-full border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="flex flex-col items-center">
                    <span className="text-[8px] font-black uppercase text-slate-400">Angle</span>
                    <span className="text-sm font-bold font-mono">{theta}°</span>
                </div>
                <div className="w-px h-6 bg-slate-200"></div>
                <div className="flex flex-col items-center">
                    <span className="text-[8px] font-black uppercase text-slate-400">Radius</span>
                    <span className="text-sm font-bold font-mono">{radiusVar?.value}u</span>
                </div>
            </div>
        </div>
    );
};