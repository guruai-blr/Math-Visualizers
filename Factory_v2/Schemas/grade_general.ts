import { V2Blueprint } from '../types';

export const grade_general: Record<string, V2Blueprint> = {
    '000001': {
        meta: {
            uid: '000001',
            syllabus_uid: 'GEN01MA01',
            grade: 'General',
            chapter: '01',
            title: 'The Function Machine',
            description: 'A logic visualizer for input-process-output systems.',
            keywords: ['functions', 'logic', 'algebra', 'machine'],
            renderer: 'studio'
        },
        layout: 'split-panel',
        entities: [
            { id: 'user_eq', type: 'string_variable', value: 'x^2 + 5' },
            { id: 'active_eq', type: 'string_variable', value: 'x^2 + 5' },
            { id: 'input_x', type: 'variable', value: 3 },
        ],
        widgets: [
            { type: 'text_input', id: 'ti_eq', label: 'Rule', targetParam: 'user_eq' },
            { type: 'slider', id: 's_x', label: 'Input x', min: -10, max: 10, step: 0.5, targetParam: 'input_x' },
            { type: 'solve_button', id: 'btn_solve', label: 'Compute', sourceParam: 'user_eq', targetParam: 'active_eq' }
        ]
    },
    '000002': {
        meta: {
            uid: '000002',
            syllabus_uid: 'GEN01MA02',
            grade: 'General',
            chapter: '02',
            title: 'Pythagoras Visual Proof',
            description: 'Interactive a² + b² = c² geometric proof.',
            keywords: ['geometry', 'pythagoras', 'theorem', 'area'],
            renderer: '2d'
        },
        layout: 'split-panel',
        entities: [
            { id: 'A', type: 'point', x: 220, y: 320, behavior: 'static', label: "'A'"},
            { id: 'B', type: 'point', x: 370, y: 320, behavior: 'draggable', label: "'B'", constraint: { type: 'horizontal', y: 320 }},
            { id: 'C', type: 'point', x: 220, y: 170, behavior: 'draggable', label: "'C'", constraint: { type: 'vertical', x: 220 }},
            { id: 'poly_a', type: 'polygon', points: ['A', 'C'], fillColor: '#ef444422', strokeColor: '#ef4444'},
            { id: 'tri', type: 'polygon', points: ['A', 'B', 'C'], fillColor: '#ffffff', strokeColor: '#0f172a' },
        ],
        widgets: [
            { type: 'metric', id: 'm_a2', label: 'a²', expression: '(dist(A,C)/50)^2' },
            { type: 'metric', id: 'm_b2', label: 'b²', expression: '(dist(A,B)/50)^2' },
            { type: 'metric', id: 'm_c2', label: 'c²', expression: '(dist(B,C)/50)^2' },
        ]
    }
};