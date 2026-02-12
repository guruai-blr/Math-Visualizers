import { V2Blueprint } from '../types';

export const grade10: Record<string, V2Blueprint> = {
    '100001': {
        meta: { 
            uid: '100001', 
            syllabus_uid: 'NC10MA04',
            grade: '10', 
            chapter: '04', 
            title: 'Quadratic Formula Solver', 
            description: 'Find roots using the discriminant method.',
            keywords: ['algebra', 'roots', 'quadratic formula', 'discriminant'],
            renderer: 'equation' 
        },
        layout: 'split-panel',
        entities: [
            { id: 'a', type: 'variable', value: 1 },
            { id: 'b', type: 'variable', value: -3 },
            { id: 'c', type: 'variable', value: 2 },
        ],
        steps: [
            { id: 's1', equation: "a + 'x² + ' + b + 'x + ' + c + ' = 0'", description: "'Given Equation'" },
            { id: 's2', equation: "'Δ = ' + (b**2 - 4*a*c)", description: "'Discriminant Calculation'" },
            { id: 's3', equation: "'x₁ = ' + ((-b + sqrt(b**2 - 4*a*c)) / (2*a))", description: "'First Root'" }
        ],
        widgets: [
            { type: 'slider', id: 's_a', label: 'a', min: -5, max: 5, step: 1, targetParam: 'a' },
            { type: 'slider', id: 's_b', label: 'b', min: -10, max: 10, step: 1, targetParam: 'b' },
            { type: 'slider', id: 's_c', label: 'c', min: -10, max: 10, step: 1, targetParam: 'c' },
        ]
    }
};