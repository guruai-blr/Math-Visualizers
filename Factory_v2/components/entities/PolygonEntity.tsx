import React from 'react';
import { PolygonEntity as PolygonEntityType, Entity, PointEntity, ComputedPointEntity } from '../../types';

interface PolygonEntityProps {
    entity: PolygonEntityType;
    allEntities: Entity[];
}

export const PolygonEntity: React.FC<PolygonEntityProps> = ({ entity, allEntities }) => {
    const pointsStr = entity.points
        .map(pId => {
            const p = allEntities.find(ent => ent.id === pId) as (PointEntity | ComputedPointEntity);
            return (p && p.x !== undefined && p.y !== undefined && isFinite(p.x) && isFinite(p.y)) ? `${p.x},${p.y}` : null;
        })
        .filter(Boolean)
        .join(' ');

    if (!pointsStr) return null;

    return <polygon points={pointsStr} fill={entity.fillColor || 'rgba(99, 102, 241, 0.1)'} stroke={entity.strokeColor || '#6366f1'} strokeWidth={2} strokeLinejoin="round" className="pointer-events-none transition-all duration-150" />;
};