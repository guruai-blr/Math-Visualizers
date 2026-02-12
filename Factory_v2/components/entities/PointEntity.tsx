import React from 'react';
import { MathEngine } from '../../MathEngine';
import { PointEntity as PointEntityType } from '../../types';

interface PointEntityProps {
    entity: PointEntityType;
    engine: MathEngine;
    isDragged: boolean;
    onPointerDown: (e: React.PointerEvent) => void;
}

export const PointEntity: React.FC<PointEntityProps> = ({ entity, engine, isDragged, onPointerDown }) => {
    const isDraggable = entity.behavior === 'draggable';
    
    return (
        <g transform={`translate(${entity.x}, ${entity.y})`} style={{ cursor: isDraggable ? (isDragged ? 'grabbing' : 'grab') : 'default', touchAction: 'none' }} onPointerDown={onPointerDown}>
            <circle r={isDraggable ? 20 : 10} fill="transparent" />
            <circle r={isDraggable ? 7 : 4} fill={entity.color || '#1e293b'} stroke="white" strokeWidth={2} className="transition-transform duration-150" style={{ transform: isDragged ? 'scale(1.4)' : 'scale(1)' }}/>
            {entity.label && (
                <text y={-18} textAnchor="middle" fontSize="12" fill={entity.color || '#1e293b'} fontWeight="bold" className="pointer-events-none select-none" paintOrder="stroke" stroke="white" strokeWidth="2px" strokeLinejoin="round">
                    {engine.evaluate(entity.label)}
                </text>
            )}
        </g>
    );
};