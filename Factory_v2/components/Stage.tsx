
import React, { useSyncExternalStore, useRef, useState } from 'react';
import { MathEngine } from '../MathEngine';
import { Entity } from '../types';
import { GridEntity } from './entities/GridEntity';
import { FunctionEntity } from './entities/FunctionEntity';
import { LineEntity } from './entities/LineEntity';
import { PolygonEntity } from './entities/PolygonEntity';
import { CircleEntity } from './entities/CircleEntity';
import { TextEntity } from './entities/TextEntity';
import { PointEntity } from './entities/PointEntity';
import { ComputedPointEntity } from './entities/ComputedPointEntity';

interface StageProps {
    engine: MathEngine;
}

export const Stage: React.FC<StageProps> = ({ engine }) => {
    const svgRef = useRef<SVGSVGElement>(null);
    const entities = useSyncExternalStore(engine.subscribe, engine.getSnapshot);
    const [draggedId, setDraggedId] = useState<string | null>(null);
    const viewBox = '0 0 500 500';

    const getSVGPoint = (e: React.PointerEvent) => {
        if (svgRef.current) {
            const pt = svgRef.current.createSVGPoint();
            pt.x = e.clientX;
            pt.y = e.clientY;
            return pt.matrixTransform(svgRef.current.getScreenCTM()?.inverse());
        }
        return null;
    };

    const handlePointerDown = (e: React.PointerEvent, id: string) => {
        const entity = engine.getEntity(id);
        if (entity && entity.type === 'point' && entity.behavior === 'draggable') {
            setDraggedId(id);
            (e.target as Element).setPointerCapture(e.pointerId);
            e.stopPropagation();
        }
    };

    const handlePointerMove = (e: React.PointerEvent) => {
        if (draggedId && svgRef.current) {
            const svgP = getSVGPoint(e);
            if (svgP) engine.movePoint(draggedId, svgP.x, svgP.y);
        }
    };

    const handlePointerUp = (e: React.PointerEvent) => {
        if (draggedId) {
            setDraggedId(null);
            (e.target as Element).releasePointerCapture(e.pointerId);
        }
    };

    const renderEntity = (e: Entity) => {
        switch (e.type) {
            case 'grid': return <GridEntity key={e.id} entity={e} allEntities={entities} />;
            case 'function': return <FunctionEntity key={e.id} entity={e} engine={engine} />;
            case 'line': return <LineEntity key={e.id} entity={e} allEntities={entities} />;
            case 'polygon': return <PolygonEntity key={e.id} entity={e} allEntities={entities} />;
            case 'circle': return <CircleEntity key={e.id} entity={e} allEntities={entities} />;
            case 'text': return <TextEntity key={e.id} entity={e} engine={engine} />;
            case 'point': return <PointEntity key={e.id} entity={e} engine={engine} isDragged={draggedId === e.id} onPointerDown={(ev) => handlePointerDown(ev, e.id)} />;
            case 'computed_point': return <ComputedPointEntity key={e.id} entity={e} engine={engine} />;
            default: return null;
        }
    };
    
    const drawOrder = { grid: 0, polygon: 1, circle: 2, line: 3, function: 4, computed_point: 5, point: 6, text: 7 };
    const sortedEntities = [...entities].sort((a, b) => (drawOrder[a.type as keyof typeof drawOrder] ?? 99) - (drawOrder[b.type as keyof typeof drawOrder] ?? 99));

    return (
        <div className="w-full h-full aspect-square bg-white rounded-lg overflow-hidden shadow-inner flex items-center justify-center">
            <svg ref={svgRef} viewBox={viewBox} className={`w-full h-full max-h-[500px] max-w-[500px] ${draggedId ? 'cursor-grabbing' : ''}`} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onPointerLeave={handlePointerUp}>
                {sortedEntities.map(renderEntity)}
            </svg>
        </div>
    );
};
