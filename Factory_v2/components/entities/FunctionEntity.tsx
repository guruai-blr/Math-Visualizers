import React from 'react';
import { MathEngine } from '../../MathEngine';
import { FunctionEntity as FunctionEntityType } from '../../types';

interface FunctionEntityProps {
    entity: FunctionEntityType;
    engine: MathEngine;
}

export const FunctionEntity: React.FC<FunctionEntityProps> = ({ entity, engine }) => {
    const pathData = engine.getFunctionPath(entity.expression, 500, 500);
    return <path d={pathData} fill="none" stroke={entity.color || '#6366f1'} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none transition-all duration-150" />;
};