import React from 'react';
import { MathEngine } from '../../MathEngine';
import { ComputedPointEntity as ComputedPointEntityType } from '../../types';

interface ComputedPointEntityProps {
    entity: ComputedPointEntityType;
    engine: MathEngine;
}

export const ComputedPointEntity: React.FC<ComputedPointEntityProps> = ({ entity, engine }) => {
    if (entity.x === undefined || entity.y === undefined || !isFinite(entity.x) || !isFinite(entity.y)) return null;

    return (
        <g transform={`translate(${entity.x}, ${entity.y})`} className="pointer-events-none">
            <circle r={5} fill={entity.color || '#ef4444'} stroke="white" strokeWidth={1.5} />
            {entity.label && (
                 <text y={-16} textAnchor="middle" fontSize="11" fill={entity.color || '#ef4444'} fontWeight="bold" className="select-none" paintOrder="stroke" stroke="white" strokeWidth="3px" strokeLinejoin="round">
                    {engine.evaluate(entity.label)}
                </text>
            )}
        </g>
    );
};