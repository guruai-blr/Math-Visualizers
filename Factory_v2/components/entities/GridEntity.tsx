import React from 'react';
import { GridEntity as GridEntityType, Entity } from '../../types';
import { AxisLabels } from './AxisLabels';

interface GridEntityProps {
    entity: GridEntityType;
    allEntities: Entity[];
}

export const GridEntity: React.FC<GridEntityProps> = ({ entity, allEntities }) => {
    const isFunctionPlotter = allEntities.some(e => e.type === 'function');
    return (
        <g className="pointer-events-none">
            {/* White background */}
            <rect x="0" y="0" width="500" height="500" fill="white" />
            
            {/* 
               Grid pattern rect removed to follow directive: "REMOVE GRIDS ONLY HAVE 0 0 X Y LINES"
               This ensures a clean focused view for geometry and graph visualizers.
            */}
            
            {isFunctionPlotter && <AxisLabels />}
        </g>
    );
};