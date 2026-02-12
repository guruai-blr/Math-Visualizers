import React, { useSyncExternalStore, useId } from 'react';
import { MathEngine } from '../MathEngine';
import { VariableEntity } from '../types';

interface NumberLineStageProps {
    engine: MathEngine;
}

const JumperCharacter: React.FC<{ x: number, y: number }> = ({ x, y }) => (
    <g transform={`translate(${x}, ${y})`} className="transition-transform duration-500 ease-out">
        <g transform="scale(1.5)">
            <path d="M-10,0 a10,10 0 1,1 20,0 Z" fill="#4f46e5" />
            <circle cx="-4" cy="-3" r="2" fill="white" />
            <circle cx="4" cy="-3" r="2" fill="white" />
            <circle cx="-4" cy="-3" r="1" fill="black" />
            <circle cx="4" cy="-3" r="1" fill="black" />
        </g>
    </g>
);

export const NumberLineStage: React.FC<NumberLineStageProps> = ({ engine }) => {
    const entities = useSyncExternalStore(engine.subscribe, engine.getSnapshot);
    const uniqueId = useId();

    const startNum = (entities.find(e => e.id === 'start_num') as VariableEntity)?.value || 0;
    const opNum = (entities.find(e => e.id === 'op_num') as VariableEntity)?.value || 0;
    const endNum = startNum + opNum;

    const viewBoxWidth = 800;
    const viewBoxHeight = 300;
    const lineY = viewBoxHeight / 2;

    const minVal = -15;
    const maxVal = 15;
    const range = maxVal - minVal;
    const pixelsPerUnit = (viewBoxWidth - 100) / range;

    const valueToX = (val: number) => {
        return 50 + (val - minVal) * pixelsPerUnit;
    };

    const startX = valueToX(startNum);
    const endX = valueToX(endNum);
    
    // Arc path calculation
    const arcPath = `M ${startX} ${lineY} A ${Math.abs(endX - startX) / 2} ${Math.abs(endX - startX) / 2} 0 0 ${opNum >= 0 ? 1 : 0} ${endX} ${lineY}`;
    const showArc = opNum !== 0;
    
    return (
        <div className="w-full h-full bg-slate-50 flex items-center justify-center p-4">
            <svg width="100%" height="100%" viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}>
                {/* Main Number Line */}
                <line x1="0" y1={lineY} x2={viewBoxWidth} y2={lineY} stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />

                {/* Ticks and Labels */}
                {Array.from({ length: range + 1 }).map((_, i) => {
                    const val = minVal + i;
                    const x = valueToX(val);
                    const isMajorTick = val % 5 === 0;
                    return (
                        <g key={val}>
                            <line x1={x} y1={lineY - (isMajorTick ? 12 : 6)} x2={x} y2={lineY + (isMajorTick ? 12 : 6)} stroke="#cbd5e1" strokeWidth="2" />
                            <text x={x} y={lineY + 35} textAnchor="middle" fontSize="14" fontWeight="bold" fill={val === 0 ? '#1e293b' : val > 0 ? '#2563eb' : '#dc2626'}>
                                {val}
                            </text>
                        </g>
                    );
                })}
                
                {/* Jump Arc */}
                {showArc && (
                    <g>
                        <path id={`arc-path-${uniqueId}`} d={arcPath} fill="none" stroke={opNum > 0 ? '#22c55e' : '#f87171'} strokeWidth="3" strokeDasharray="8 4" />
                        <text dy="-10" textAnchor="middle" fill={opNum > 0 ? '#166534' : '#991b1b'} fontSize="16" fontWeight="bold">
                            <textPath href={`#arc-path-${uniqueId}`} startOffset="50%">
                               {opNum > 0 ? `+${opNum}`: opNum}
                            </textPath>
                        </text>
                    </g>
                )}

                {/* Jumper Character */}
                <JumperCharacter x={endX} y={lineY - 20} />
                
                {/* Result Indicator */}
                 <g transform={`translate(${endX}, ${lineY})`}>
                    <path d="M 0 15 L -8 25 L 8 25 Z" fill="#4f46e5" />
                    <circle cx="0" cy="15" r="4" fill="white" />
                </g>
            </svg>
        </div>
    );
};