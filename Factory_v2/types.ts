export type EntityID = string;
export type Color = string;

// --- PRIMITIVES ---
export interface PointEntity {
    id: EntityID;
    type: 'point';
    x: number;
    y: number;
    label?: string;
    color?: Color;
    behavior: 'static' | 'draggable';
    constraint?: Constraint; 
    gridSnap?: number; // Added for snapping to specific grid increments
}

export interface ComputedPointEntity {
    id: EntityID;
    type: 'computed_point';
    xExpression: string;
    yExpression: string;
    label?: string;
    color?: Color;
    x?: number;
    y?: number;
}

export interface TextEntity {
    id: EntityID;
    type: 'text';
    x: number;
    y: number;
    xExpression?: string;
    yExpression?: string;
    content: string;
    fontSize?: number;
    color?: Color;
}

export interface LineEntity {
    id: EntityID;
    type: 'line';
    p1: EntityID; 
    p2: EntityID; 
    color?: Color;
    style?: 'solid' | 'dashed' | 'vector';
}

export interface PolygonEntity {
    id: EntityID;
    type: 'polygon';
    points: EntityID[]; 
    fillColor?: Color;
    strokeColor?: Color;
}

export interface CircleEntity {
    id: EntityID;
    type: 'circle';
    center: EntityID;
    radiusPoint?: EntityID; 
    radiusValue?: number;
    fillColor?: Color;
    strokeColor?: Color;
}

export interface GridEntity {
    id: EntityID;
    type: 'grid';
    step: number;
    color?: Color;
}

export interface FunctionEntity {
    id: EntityID;
    type: 'function';
    expression: string;
    color?: Color;
}

export interface VariableEntity {
    id: EntityID;
    type: 'variable';
    value: number;
}

export interface StringVariableEntity {
    id: EntityID;
    type: 'string_variable';
    value: string;
}

export type Entity = PointEntity | ComputedPointEntity | TextEntity | LineEntity | PolygonEntity | CircleEntity | GridEntity | FunctionEntity | VariableEntity | StringVariableEntity;

export type Constraint = 
    | { type: 'horizontal'; y: number }
    | { type: 'vertical'; x: number }
    | { type: 'on_circle'; centerId: EntityID; radius: number }
    | { type: 'on_line'; p1: EntityID; p2: EntityID };

export type Widget = 
    | { type: 'text'; id: string; content: string; style?: 'normal' | 'instruction' | 'success' | 'warning'; condition?: string; }
    | { type: 'slider'; id: string; label: string; min: number; max: number; step: number; targetParam: string }
    | { type: 'input'; id: string; label: string; targetParam: string }
    | { type: 'metric'; id: string; label: string; expression: string; format?: string; unit?: string; condition?: string; }
    | { type: 'separator'; id: string }
    | { type: 'group'; id: string; label?: string; children: Widget[] }
    | { type: 'button_group'; id: string; targetParam: string; options: { label: string; value: number }[] }
    | { type: 'text_input'; id: string; label: string; targetParam: string }
    | { type: 'operator_pad'; id: string; targetParam: string }
    | { type: 'solve_button'; id: string; label: string; sourceParam: string; targetParam: string }
    | { type: 'bodmas_steps'; id: string; equationParam: string; inputXParam: string; };

export interface EquationStep {
    id: string;
    equation: string;
    description: string;
    condition?: string;
}

export interface Goal {
    id: string;
    condition: string;
    description: string;
}

export interface V2Blueprint {
    meta: {
        uid: string;
        grade: string;
        chapter: string;
        title: string;
        description: string;
        syllabus_uid?: string;
        keywords?: string[];
        renderer?: '2d' | '3d' | 'stats' | 'equation' | 'prime' | 'function_plot' | 'equation_solver' | 'studio' | 'probability' | 'fraction_wall' | 'number_line' | 'bodmas' | string;
        topics?: string[];
        pedagogy?: string;
    };
    
    entities: Entity[];
    
    layout: 'canvas-only' | 'split-panel' | 'full-screen-studio';
    widgets: Widget[];
    steps?: EquationStep[]; 
    goals?: Goal[];
}