import React from 'react';
import { MathEngine } from '../../MathEngine';
import { TextEntity as TextEntityType } from '../../types';

interface TextEntityProps {
    entity: TextEntityType;
    engine: MathEngine;
}

export const TextEntity: React.FC<TextEntityProps> = ({ entity, engine }) => {
    const xPos = entity.xExpression ? Number(engine.evaluate(entity.xExpression)) : entity.x;
    const yPos = entity.yExpression ? Number(engine.evaluate(entity.yExpression)) : entity.y;
    
    if (!isFinite(xPos) || !isFinite(yPos)) return null;

    return (
        <text x={xPos} y={yPos} fontSize={entity.fontSize || 12} fill={entity.color || '#1e293b'} textAnchor="middle" alignmentBaseline="middle" className="pointer-events-none select-none font-sans font-bold" paintOrder="stroke" stroke="white" strokeWidth="3px" strokeLinejoin="round">
            {engine.evaluate(entity.content)}
        </text>
    );
};