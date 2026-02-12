import { V2Blueprint } from '../types';

export const grade8: Record<string, V2Blueprint> = {
    'NC08MA02': {
        meta: { uid: 'NC08MA02', grade: '8', chapter: '02', title: 'Linear Equations Solver', description: 'Isolate variables step by step.', renderer: 'equation' },
        layout: 'split-panel',
        entities: [
            { id: 'a', type: 'variable', value: 2 },
            { id: 'b', type: 'variable', value: 5 },
            { id: 'c', type: 'variable', value: 11 },
        ],
        steps: [
            { id: 's1', equation: "a + 'x + ' + b + ' = ' + c", description: "'Initial Equation'" },
            { id: 's2', equation: "a + 'x = ' + c + ' - ' + b", description: "'Move constant term to right'", condition: "b != 0" },
            { id: 's3', equation: "'x = ' + ((c-b)/a)", description: "'Divide by coefficient of x'" }
        ],
        widgets: [
            { type: 'slider', id: 'sa', label: 'a', min: 1, max: 10, step: 1, targetParam: 'a' },
            { type: 'slider', id: 'sb', label: 'b', min: -10, max: 10, step: 1, targetParam: 'b' },
            { type: 'slider', id: 'sc', label: 'c', min: -20, max: 20, step: 1, targetParam: 'c' }
        ]
    },
    'NC08MA03': {
        meta: { 
            uid: 'NC08MA03', 
            grade: '8', 
            chapter: '03', 
            title: 'Quadrilateral Explorer', 
            description: 'Drag the vertices to explore the properties of different quadrilaterals. The shape will be classified in real-time based on its geometric properties.',
            renderer: 'quadrilateral'
        },
        layout: 'split-panel',
        entities: [
            { id: 'grid', type: 'grid', step: 25 },
            { id: 'A', type: 'point', x: 150, y: 300, behavior: 'draggable', label: "'A'", gridSnap: 25 },
            { id: 'B', type: 'point', x: 350, y: 300, behavior: 'draggable', label: "'B'", gridSnap: 25 },
            { id: 'C', type: 'point', x: 400, y: 150, behavior: 'draggable', label: "'C'", gridSnap: 25 },
            { id: 'D', type: 'point', x: 100, y: 150, behavior: 'draggable', label: "'D'", gridSnap: 25 },
            { id: 'quad', type: 'polygon', points: ['A', 'B', 'C', 'D'], fillColor: '#6366f122', strokeColor: '#6366f1' },
            { id: 'shape_name', type: 'string_variable', value: 'Quadrilateral' }
        ],
        widgets: [
            { type: 'group', id: 'grp_info', label: 'Classification', children: [
                { type: 'metric', id: 'm_type', label: 'Shape Type', expression: 'shape_name.value' }
            ]},
            { type: 'group', id: 'grp_sides', label: 'Side Lengths (in units)', children: [
                { type: 'metric', id: 'side_ab', label: 'Side AB', expression: 'dist(A,B)/25' },
                { type: 'metric', id: 'side_bc', label: 'Side BC', expression: 'dist(B,C)/25' },
                { type: 'metric', id: 'side_cd', label: 'Side CD', expression: 'dist(C,D)/25' },
                { type: 'metric', id: 'side_da', label: 'Side DA', expression: 'dist(D,A)/25' },
            ]},
            { type: 'group', id: 'grp_angles', label: 'Interior Angles', children: [
                { type: 'metric', id: 'ang_a', label: '∠A', expression: 'angle(D,A,B)', unit: '°' },
                { type: 'metric', id: 'ang_b', label: '∠B', expression: 'angle(A,B,C)', unit: '°' },
                { type: 'metric', id: 'ang_c', label: '∠C', expression: 'angle(B,C,D)', unit: '°' },
                { type: 'metric', id: 'ang_d', label: '∠D', expression: 'angle(C,D,A)', unit: '°' },
            ]}
        ]
    },
    'NC08MA05': {
        meta: { uid: 'NC08MA05', grade: '8', chapter: '05', title: 'Dot Grid Squares', description: 'Visualize square numbers as a physical grid of points.', renderer: 'dot_grid' },
        layout: 'split-panel',
        entities: [
            { id: 'n', type: 'variable', value: 4 }
        ],
        widgets: [
            { type: 'slider', id: 'sn', label: 'Side Length (n)', min: 1, max: 10, step: 1, targetParam: 'n' },
            { type: 'metric', id: 'm_sq', label: 'Total Dots (n²)', expression: 'n * n' }
        ]
    },
    'NC08MA08': {
        meta: { uid: 'NC08MA08', grade: '8', chapter: '08', title: 'Algebraic Identity Proof', description: 'Visual proof of (a+b)² = a² + 2ab + b².' },
        layout: 'split-panel',
        entities: [
            { id: 'a', type: 'variable', value: 3 },
            { id: 'b', type: 'variable', value: 2 },
            { id: 'O', type: 'point', x: 50, y: 50, behavior: 'static' },
            { id: 'P_a', type: 'computed_point', xExpression: 'O.x + a*50', yExpression: 'O.y' },
            { id: 'P_ab', type: 'computed_point', xExpression: 'O.x + (a+b)*50', yExpression: 'O.y' },
            { id: 'P_h', type: 'computed_point', xExpression: 'O.x', yExpression: 'O.y + a*50' },
            { id: 'P_hb', type: 'computed_point', xExpression: 'O.x', yExpression: 'O.y + (a+b)*50' },
            { id: 'C_aa', type: 'computed_point', xExpression: 'O.x + a*50', yExpression: 'O.y + a*50' },
            { id: 'C_ab', type: 'computed_point', xExpression: 'O.x + (a+b)*50', yExpression: 'O.y + a*50' },
            { id: 'C_ba', type: 'computed_point', xExpression: 'O.x + a*50', yExpression: 'O.y + (a+b)*50' },
            { id: 'C_bb', type: 'computed_point', xExpression: 'O.x + (a+b)*50', yExpression: 'O.y + (a+b)*50' },
            { id: 'A2', type: 'polygon', points: ['O', 'P_a', 'C_aa', 'P_h'], fillColor: '#ef444433', strokeColor: '#ef4444' },
            { id: 'AB1', type: 'polygon', points: ['P_a', 'P_ab', 'C_ab', 'C_aa'], fillColor: '#3b82f633', strokeColor: '#3b82f6' },
            { id: 'AB2', type: 'polygon', points: ['P_h', 'C_aa', 'C_ba', 'P_hb'], fillColor: '#3b82f633', strokeColor: '#3b82f6' },
            { id: 'B2', type: 'polygon', points: ['C_aa', 'C_ab', 'C_bb', 'C_ba'], fillColor: '#10b98133', strokeColor: '#10b981' }
        ],
        widgets: [
            { type: 'slider', id: 'sa', label: 'Side a', min: 1, max: 5, step: 0.1, targetParam: 'a' },
            { type: 'slider', id: 'sb', label: 'Side b', min: 1, max: 4, step: 0.1, targetParam: 'b' },
            { type: 'metric', id: 'mtot', label: 'Total (a+b)²', expression: '(a+b)^2' }
        ]
    }
};