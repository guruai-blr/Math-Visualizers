import { V2Blueprint } from '../types';

export const grade9: Record<string, V2Blueprint> = {
    'NC09MA02': {
        meta: { uid: 'NC09MA02', grade: '9', chapter: '02', title: 'Polynomial Zeros', description: 'Observe the zeros of a quadratic polynomial visually on a graph.' },
        layout: 'split-panel',
        entities: [
            { id: 'grid', type: 'grid', step: 50 },
            { id: 'a', type: 'variable', value: 1 },
            { id: 'b', type: 'variable', value: 0 },
            { id: 'c', type: 'variable', value: -4 },
            { id: 'f', type: 'function', expression: 'a*x^2 + b*x + c', color: '#10b981' }
        ],
        widgets: [
            { type: 'slider', id: 'sa', label: 'Coefficient a', min: -5, max: 5, step: 0.1, targetParam: 'a' },
            { type: 'slider', id: 'sb', label: 'Coefficient b', min: -5, max: 5, step: 0.1, targetParam: 'b' },
            { type: 'slider', id: 'sc', label: 'Constant c', min: -10, max: 10, step: 0.1, targetParam: 'c' },
            { type: 'separator', id: 'sep' },
            { type: 'metric', id: 'm_eq', label: 'Current Function', expression: "a + 'x² + ' + b + 'x + ' + c" }
        ]
    },
    'NC09MA05': {
        meta: { 
            uid: 'NC09MA05', 
            grade: '9', 
            chapter: '05', 
            title: 'Unit Circle Explorer', 
            description: 'Drag point P to see trigonometric relationships.' 
        },
        layout: 'split-panel',
        entities: [
            { id: 'grid', type: 'grid', step: 50 },
            { id: 'O', type: 'point', x: 250, y: 250, behavior: 'static', label: "'O'" },
            { id: 'P', type: 'point', x: 400, y: 250, behavior: 'draggable', constraint: { type: 'on_circle', centerId: 'O', radius: 150 }, label: "'P'" },
            { id: 'C', type: 'circle', center: 'O', radiusValue: 150, strokeColor: '#cbd5e1' },
            { id: 'line_radius', type: 'line', p1: 'O', p2: 'P', color: '#475569' },
        ],
        widgets: [
             { type: 'group', id: 'grp_trig', label: 'Trigonometry', children: [
                { type: 'metric', id: 'm_angle', label: 'Angle θ', expression: "round(atan2(O.y - P.y, P.x - O.x) * 180 / PI) + '°'" },
                { type: 'metric', id: 'm_cos', label: 'cos(θ)', expression: '(P.x - O.x) / 150' },
                { type: 'metric', id: 'm_sin', label: 'sin(θ)', expression: '(O.y - P.y) / 150' },
            ]}
        ]
    },
    'NC09MA10': {
        meta: { 
            uid: 'NC09MA10', 
            grade: '9', 
            chapter: '10', 
            title: "Heron's Formula Explorer", 
            description: "Calculate triangle area using only its three side lengths. Drag vertices A, B, or C to see the formula in action." 
        },
        layout: 'split-panel',
        entities: [
            { id: 'A', type: 'point', x: 250, y: 100, behavior: 'draggable', label: "'A'" },
            { id: 'B', type: 'point', x: 100, y: 350, behavior: 'draggable', label: "'B'" },
            { id: 'C', type: 'point', x: 400, y: 350, behavior: 'draggable', label: "'C'" },
            { id: 'poly', type: 'polygon', points: ['A', 'B', 'C'], fillColor: '#f59e0b22', strokeColor: '#f59e0b' }
        ],
        widgets: [
            { type: 'group', id: 'sides', label: 'Side Lengths', children: [
                { type: 'metric', id: 'a', label: 'Side a (BC)', expression: 'dist(B,C)/50', unit: 'cm' },
                { type: 'metric', id: 'b', label: 'Side b (AC)', expression: 'dist(A,C)/50', unit: 'cm' },
                { type: 'metric', id: 'c', label: 'Side c (AB)', expression: 'dist(A,B)/50', unit: 'cm' }
            ]},
            { type: 'group', id: 'heron', label: 'Calculation Steps', children: [
                { type: 'metric', id: 's', label: 'Semi-perimeter (s)', expression: '(dist(A,B)+dist(B,C)+dist(A,C))/(2*50)', unit: 'cm' },
                { type: 'metric', id: 'area', label: 'Area (√(s(s-a)(s-b)(s-c)))', expression: 'sqrt(((dist(A,B)+dist(B,C)+dist(A,C))/(2*50)) * (((dist(A,B)+dist(B,C)+dist(A,C))/(2*50)) - dist(B,C)/50) * (((dist(A,B)+dist(B,C)+dist(A,C))/(2*50)) - dist(A,C)/50) * (((dist(A,B)+dist(B,C)+dist(A,C))/(2*50)) - dist(A,B)/50))', unit: 'cm²' }
            ]}
        ]
    }
};