import React from 'react';
import { CircleEntity as CircleEntityType, Entity, PointEntity, ComputedPointEntity } from '../../types';

interface CircleEntityProps {
    entity: CircleEntityType;
    allEntities: Entity[];
}

export const CircleEntity: React.FC<CircleEntityProps> = ({ entity, allEntities }) => {
    const center = allEntities.find(ent => ent.id === entity.center) as (PointEntity | ComputedPointEntity);
    if (!center || center.x === undefined || center.y === undefined) return null;
    
    let radius = 0;
    if (entity.radiusValue) {
        radius = entity.radiusValue;
    } else if (entity.radiusPoint) {
        const radiusP = allEntities.find(ent => ent.id === entity.radiusPoint) as (PointEntity | ComputedPointEntity);
        if (radiusP && radiusP.x !== undefined && radiusP.y !== undefined) {
            radius = Math.sqrt(Math.pow(radiusP.x - center.x, 2) + Math.pow(radiusP.y - center.y, 2));
        }
    }

    return <circle cx={center.x} cy={center.y} r={radius} fill={entity.fillColor || 'none'} stroke={entity.strokeColor || '#94a3b8'} strokeWidth={1.5} className="pointer-events-none transition-all duration-150" />;
};