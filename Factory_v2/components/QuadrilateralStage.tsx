import React, { useSyncExternalStore, useRef, useState, useEffect } from 'react';
import { MathEngine } from '../MathEngine';
import { Entity, PointEntity as PointEntityType, StringVariableEntity } from '../types';
import { GridEntity } from './entities/GridEntity';
import { PolygonEntity } from './entities/PolygonEntity';
import { PointEntity as PointRenderer } from './entities/PointEntity';

// --- GEOMETRY HELPERS ---
type Point = { x: number, y: number };

const distSq = (p1: Point, p2: Point) => (p1.x - p2.x)**2 + (p1.y - p2.y)**2;

const areParallel = (p1: Point, p2: Point, p3: Point, p4: Point, tolerance: number = 100) => {
    // Using cross-product of direction vectors to check for parallelism, avoids division by zero
    const val = (p2.y - p1.y) * (p4.x - p3.x) - (p4.y - p3.y) * (p2.x - p1.x);
    return Math.abs(val) < tolerance;
};

const getAngle = (p1: Point, p2: Point, p3: Point) => {
    const v1 = { x: p1.x - p2.x, y: p1.y - p2.y };
    const v2 = { x: p3.x - p2.x, y: p3.y - p2.y };
    const dot = v1.x * v2.x + v1.y * v2.y;
    const mag1 = Math.sqrt(v1.x**2 + v1.y**2);
    const mag2 = Math.sqrt(v2.x**2 + v2.y**2);
    if (mag1 === 0 || mag2 === 0) return 0;
    const angleRad = Math.acos(dot / (mag1 * mag2));
    return angleRad * 180 / Math.PI;
};

// --- CLASSIFICATION ENGINE ---
const classifyShape = (A: Point, B: Point, C: Point, D: Point): string => {
    if (!A || !B || !C || !D) return 'Loading...';

    const sidesSq = [distSq(A, B), distSq(B, C), distSq(C, D), distSq(D, A)];
    const angles = [getAngle(D, A, B), getAngle(A, B, C), getAngle(B, C, D), getAngle(C, D, A)];

    const lenTol = 25**2 * 0.05; 
    const angleTol = 5; 

    const isParallelAB_DC = areParallel(A, B, D, C);
    const isParallelAD_BC = areParallel(A, D, B, C);
    
    if (isParallelAB_DC && isParallelAD_BC) {
        const isRightAngle = Math.abs(angles[0] - 90) < angleTol;
        const areAdjSidesEqual = Math.abs(sidesSq[0] - sidesSq[3]) < lenTol;
        if (isRightAngle && areAdjSidesEqual) return "Square";
        if (isRightAngle) return "Rectangle";
        if (areAdjSidesEqual) return "Rhombus";
        return "Parallelogram";
    }

    if (isParallelAB_DC || isParallelAD_BC) {
        return "Trapezium";
    }

    const areAdj1Equal = Math.abs(sidesSq[0] - sidesSq[3]) < lenTol;
    const areAdj2Equal = Math.abs(sidesSq[1] - sidesSq[2]) < lenTol;
    if (areAdj1Equal && areAdj2Equal) {
        return "Kite";
    }

    return "Quadrilateral";
};


export const QuadrilateralStage: React.FC<{ engine: MathEngine }> = ({ engine }) => {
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

    // Directly derive the shape name from the current entities to display on the stage.
    const A = entities.find(e => e.id === 'A') as PointEntityType;
    const B = entities.find(e => e.id === 'B') as PointEntityType;
    const C = entities.find(e => e.id === 'C') as PointEntityType;
    const D = entities.find(e => e.id === 'D') as PointEntityType;
    const shapeName = (A && B && C && D) ? classifyShape(A, B, C, D) : 'Quadrilateral';
    
    useEffect(() => {
        const shapeNameVar = entities.find(e => e.id === 'shape_name') as StringVariableEntity;
        
        // This conditional check prevents the infinite loop.
        // It only updates the engine if the calculated name is different from the one already in the engine's state.
        if (shapeNameVar && shapeName !== shapeNameVar.value) {
            engine.updateStringVariable('shape_name', shapeName);
        }
    }, [entities, engine, shapeName]);

    const renderEntity = (e: Entity) => {
        switch (e.type) {
            case 'grid': return <GridEntity key={e.id} entity={e} allEntities={entities} />;
            case 'polygon': return <PolygonEntity key={e.id} entity={e} allEntities={entities} />;
            case 'point': return <PointRenderer key={e.id} entity={e} engine={engine} isDragged={draggedId === e.id} onPointerDown={(ev) => handlePointerDown(ev, e.id)} />;
            default: return null;
        }
    };
    
    const drawOrder = { grid: 0, polygon: 1, point: 2 };
    const sortedEntities = [...entities].sort((a, b) => (drawOrder[a.type as keyof typeof drawOrder] ?? 99) - (drawOrder[b.type as keyof typeof drawOrder] ?? 99));

    return (
        <div className="w-full h-full aspect-square bg-white rounded-lg overflow-hidden shadow-inner flex items-center justify-center">
            <svg ref={svgRef} viewBox={viewBox} className={`w-full h-full max-h-[500px] max-w-[500px] ${draggedId ? 'cursor-grabbing' : ''}`} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onPointerLeave={handlePointerUp}>
                {sortedEntities.map(renderEntity)}
                <text x="250" y="40" textAnchor="middle" fontSize="18" fill="#1e293b" fontWeight="bold" className="transition-all select-none pointer-events-none" paintOrder="stroke" stroke="white" strokeWidth="4px" strokeLinejoin="round">
                    {shapeName}
                </text>
            </svg>
        </div>
    );
};