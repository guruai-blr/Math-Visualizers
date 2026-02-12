import { V2Blueprint } from '../types';

export const grade8: Record<string, V2Blueprint> = {
    '080001': {
        meta: { 
            uid: '080001', 
            syllabus_uid: 'NC08MA02',
            grade: '8', 
            chapter: '02', 
            title: 'Equation Solver Step-by-Step', 
            description: 'Learn how to isolate variables in linear equations.',
            keywords: ['algebra', 'equations', 'solving', 'steps'],
            renderer: 'equation' 
        },
        layout: 'split-panel',
        entities: [
            { id: 'a', type: 'variable', value: 2 },
            { id: 'b', type: 'variable', value: 5 },
            { id: 'c', type: 'variable', value: 11 },
        ],
        steps: [
            { id: 's1', equation: "a + 'x + ' + b + ' = ' + c", description: "'Initial Equation'" },
            { id: 's2', equation: "a + 'x = ' + c + ' - ' + b", description: "'Subtract ' + b", condition: "b !== 0" },
            { id: 's3', equation: "'x = ' + ((c - b) / a)", description: "'Divide by ' + a" }
        ],
        widgets: [
            { type: 'slider', id: 's_a', label: 'a', min: 1, max: 10, step: 1, targetParam: 'a' },
            { type: 'slider', id: 's_b', label: 'b', min: -10, max: 10, step: 1, targetParam: 'b' },
            { type: 'slider', id: 's_c', label: 'c', min: -20, max: 20, step: 1, targetParam: 'c' },
        ]
    },
    '080002': {
        meta: { 
            uid: '080002', 
            syllabus_uid: 'NC08MA04',
            grade: '8', 
            chapter: '04', 
            title: '3D Solid Explorer', 
            description: 'Visualize volumes and surface areas of 3D objects.',
            keywords: ['geometry', '3d', 'volume', 'solids'],
            renderer: '3d' 
        },
        layout: 'split-panel',
        entities: [
            { id: 'r', type: 'variable', value: 5 },
            { id: 'h', type: 'variable', value: 10 },
            { id: 'shapeType', type: 'variable', value: 1 }
        ],
        widgets: [
            { type: 'button_group', id: 'bg_shape', targetParam: 'shapeType', options: [
                { label: 'Cylinder', value: 1 }, { label: 'Sphere', value: 2 }, { label: 'Cone', value: 3 }
            ]},
            { type: 'slider', id: 's_r', label: 'Radius', min: 1, max: 10, step: 0.5, targetParam: 'r' },
            { type: 'slider', id: 's_h', label: 'Height', min: 1, max: 10, step: 0.5, targetParam: 'h' },
        ]
    }
};