import React from 'react';
import { LineEntity as LineEntityType, Entity, PointEntity, ComputedPointEntity } from '../../types';

interface LineEntityProps {
    entity: LineEntityType;
    allEntities: Entity[];
}

export const LineEntity: React.FC<LineEntityProps> = ({ entity, allEntities }) => {
    const p1 = allEntities.find(ent => ent.id === entity.p1) as (PointEntity | ComputedPointEntity);
    const p2 = allEntities.find(ent => ent.id === entity.p2) as (PointEntity | ComputedPointEntity);
    
    if (!p1 || !p2 || p1.x === undefined || p1.y === undefined || p2.x === undefined || p2.y === undefined || !isFinite(p1.x) || !isFinite(p1.y) || !isFinite(p2.x) || !isFinite(p2.y)) return null;
    
    return <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={entity.color || '#334155'} strokeWidth={1.5} strokeDasharray={entity.style === 'dashed' ? '6,4' : 'none'} className="pointer-events-none" />;
};