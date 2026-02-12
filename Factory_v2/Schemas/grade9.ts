import { V2Blueprint } from '../types';

export const grade9: Record<string, V2Blueprint> = {
    '090001': {
        meta: { 
            uid: '090001', 
            syllabus_uid: 'NC09MA02',
            grade: '9', 
            chapter: '02', 
            title: 'Quadratic Curve Modeler', 
            description: 'See how a, b, and c affect the parabola y = ax² + bx + c.',
            keywords: ['algebra', 'quadratic', 'parabola', 'functions'],
            renderer: '2d'
        },
        layout: 'split-panel',
        entities: [
            { id: 'grid', type: 'grid', step: 50 },
            { id: 'a', type: 'variable', value: 1 },
            { id: 'b', type: 'variable', value: -2 },
            { id: 'c', type: 'variable', value: -3 },
            { id: 'func', type: 'function', expression: 'a * x^2 + b * x + c', color: '#10b981' }
        ],
        widgets: [
            { type: 'slider', id: 's_a', label: 'a', min: -5, max: 5, step: 0.1, targetParam: 'a' },
            { type: 'slider', id: 's_b', label: 'b', min: -10, max: 10, step: 0.1, targetParam: 'b' },
            { type: 'slider', id: 's_c', label: 'c', min: -10, max: 10, step: 0.1, targetParam: 'c' },
        ]
    },
    '090002': {
        meta: { 
            uid: '090002', 
            syllabus_uid: 'NC09MA05', 
            grade: '9', 
            chapter: '05', 
            title: 'Unit Circle Lab', 
            description: 'Explore sin, cos and tan on the unit circle.',
            keywords: ['trigonometry', 'circle', 'sine', 'cosine'],
            renderer: '2d'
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
            { type: 'metric', id: 'm_angle', label: 'Angle', expression: "round(atan2(O.y - P.y, P.x - O.x) * 180 / PI) + '°'" },
            { type: 'metric', id: 'm_sin', label: 'sin(θ)', expression: '(O.y - P.y) / 150' },
        ]
    }
};