import { V2Blueprint } from '../types';

export const grade_general: Record<string, V2Blueprint> = {
    'GEN01MA01': {
        meta: {
            uid: 'GEN01MA01',
            grade: 'General',
            chapter: '01',
            title: 'Grapher',
            description: 'Visualize mathematical functions. Enter an algebraic rule and see the curve on the coordinate plane.',
            renderer: 'studio'
        },
        layout: 'split-panel',
        entities: [
            { id: 'user_eq', type: 'string_variable', value: 'x^2 + 5' },
            { id: 'active_eq', type: 'string_variable', value: 'x^2 + 5' },
            { id: 'input_x', type: 'variable', value: 3 },
        ],
        widgets: [
            {
                type: 'group',
                id: 'grp_config',
                label: 'Function Builder',
                children: [
                    { type: 'text', id: 'instr_1', content: "'Define your function (using x):'", style: 'instruction' },
                    { type: 'text_input', id: 'ti_eq', label: 'Algebraic Rule', targetParam: 'user_eq' },
                    { type: 'operator_pad', id: 'op_pad', targetParam: 'user_eq' },
                    { type: 'solve_button', id: 'btn_load', label: 'Update Graph', sourceParam: 'user_eq', targetParam: 'active_eq' }
                ]
            },
            {
                type: 'group',
                id: 'grp_point',
                label: 'Coordinate Selection',
                children: [
                    { type: 'input', id: 'in_x', label: 'Set X Position', targetParam: 'input_x' }
                ]
            }
        ]
    },
    'GEN01MA02': {
        meta: {
            uid: 'GEN01MA02',
            grade: 'General',
            chapter: '02',
            title: 'Pythagorean Theorem Visualizer',
            description: 'A visual proof that a² + b² = c². Drag vertices B or C to see the areas of the squares on each side perfectly balance.',
        },
        layout: 'split-panel',
        entities: [
            // Triangle vertices
            { id: 'A', type: 'point', x: 220, y: 320, behavior: 'static', label: "'A'"},
            { id: 'B', type: 'point', x: 370, y: 320, behavior: 'draggable', label: "'B'", constraint: { type: 'horizontal', y: 320 }},
            { id: 'C', type: 'point', x: 220, y: 170, behavior: 'draggable', label: "'C'", constraint: { type: 'vertical', x: 220 }},
            
            // Red Square (Side a - AC) - Needs to face Left (A -> C)
            { id: 'A1', type: 'computed_point', xExpression: 'perpX(A, C, 1)', yExpression: 'perpY(A, C, 1)' },
            { id: 'C1', type: 'computed_point', xExpression: 'perpX(C, A, -1)', yExpression: 'perpY(C, A, -1)' },
            { id: 'poly_a', type: 'polygon', points: ['A', 'C', 'C1', 'A1'], fillColor: '#ef444422', strokeColor: '#ef4444'},
            
            // Blue Square (Side b - AB) - Needs to face Down (A -> B)
            { id: 'A2', type: 'computed_point', xExpression: 'perpX(A, B, -1)', yExpression: 'perpY(A, B, -1)' },
            { id: 'B2', type: 'computed_point', xExpression: 'perpX(B, A, 1)', yExpression: 'perpY(B, A, 1)' },
            { id: 'poly_b', type: 'polygon', points: ['A', 'B', 'B2', 'A2'], fillColor: '#3b82f622', strokeColor: '#3b82f6'},

            // Green Square (Hypotenuse c - CB) - Needs to face Up-Right
            { id: 'C3', type: 'computed_point', xExpression: 'perpX(C, B, 1)', yExpression: 'perpY(C, B, 1)' },
            { id: 'B3', type: 'computed_point', xExpression: 'B.x + (B.y-C.y)', yExpression: 'B.y + (C.x-B.x)' },
            { id: 'B3_comp', type: 'computed_point', xExpression: 'perpX(B, C, -1)', yExpression: 'perpY(B, C, -1)' },
            { id: 'poly_c', type: 'polygon', points: ['C', 'B', 'B3_comp', 'C3'], fillColor: '#10b98122', strokeColor: '#10b981'},
            
            // Main Triangle
            { id: 'tri', type: 'polygon', points: ['A', 'B', 'C'], fillColor: '#ffffff', strokeColor: '#0f172a' },

            // Centered Labels
            { id: 'lab_a', type: 'text', x: 0, y: 0, xExpression: 'A.x - 12', yExpression: '(A.y + C.y)/2', content: "'a'", color: '#ef4444' },
            { id: 'lab_b', type: 'text', x: 0, y: 0, xExpression: '(A.x + B.x)/2', yExpression: 'A.y + 18', content: "'b'", color: '#3b82f6' },
            { id: 'lab_c', type: 'text', x: 0, y: 0, xExpression: '(B.x + C.x)/2 + 15', yExpression: '(B.y + C.y)/2 - 15', content: "'c'", color: '#10b981' },
        ],
        widgets: [
            { type: 'group', id: 'grp_calc', label: 'Real-time Calculations', children: [
                { type: 'metric', id: 'm_a', label: 'Length a', expression: 'dist(A,C)/50' },
                { type: 'metric', id: 'm_b', label: 'Length b', expression: 'dist(A,B)/50' },
                { type: 'metric', id: 'm_c', label: 'Length c', expression: 'dist(B,C)/50' },
                { type: 'separator', id: 's1' },
                { type: 'metric', id: 'm_a2', label: 'Area a²', expression: '(dist(A,C)/50)^2' },
                { type: 'metric', id: 'm_b2', label: 'Area b²', expression: '(dist(A,B)/50)^2' },
                { type: 'metric', id: 'm_c2', label: 'Area c²', expression: '(dist(B,C)/50)^2' },
                { type: 'text', id: 't_res', content: "'Total a² + b² = ' + round((dist(A,C)/50)^2 + (dist(A,B)/50)^2)", style: 'success' }
            ]}
        ]
    },
    'GEN01MA03': {
        meta: {
            uid: 'GEN01MA03',
            grade: 'General',
            chapter: '03',
            title: 'Prime Factorization',
            description: 'Visualize the recursive process of splitting a number into its prime factors.',
            renderer: 'prime'
        },
        layout: 'split-panel',
        entities: [
            { id: 'num_input', type: 'variable', value: 36 },
            { id: 'result_str', type: 'string_variable', value: '' }
        ],
        widgets: [
            { type: 'group', id: 'g_prime', label: 'Number Entry', children: [
                { type: 'input', id: 'i_num', label: 'Enter Composite Number', targetParam: 'num_input' },
                { type: 'text', id: 't_res', content: "'Factorization: ' + result_str.value", style: 'success' }
            ]}
        ]
    },
    'GEN01MA04': {
        meta: {
            uid: 'GEN01MA04',
            grade: 'General',
            chapter: '04',
            title: 'BODMAS Explainer',
            description: 'The machine shows the order of operations in real-time. Brackets, Orders, Division/Multiplication, and Addition/Subtraction.',
            renderer: 'bodmas'
        },
        layout: 'split-panel',
        entities: [
            { id: 'user_eq', type: 'string_variable', value: '((15 + 5) * 2 / 5) + 3^2 - (10 / (2 + 3))' },
            { id: 'active_eq', type: 'string_variable', value: '((15 + 5) * 2 / 5) + 3^2 - (10 / (2 + 3))' }
        ],
        widgets: [
            {
                type: 'group',
                id: 'grp_input',
                label: 'Problem Input',
                children: [
                    { type: 'text', id: 't_instr', content: "'Enter a purely numerical expression below:'", style: 'instruction' },
                    { type: 'text_input', id: 'ti_eq', label: 'Numerical Rule', targetParam: 'user_eq' },
                    { type: 'operator_pad', id: 'op_pad', targetParam: 'user_eq' },
                    { type: 'solve_button', id: 'btn_solve', label: 'Run Explainer', sourceParam: 'user_eq', targetParam: 'active_eq' }
                ]
            },
            {
                 type: 'group',
                 id: 'grp_output',
                 label: 'Solution Summary',
                 children: [
                    { type: 'metric', id: 'm_res', label: 'Calculated Result', expression: 'active_eq.value === "" ? 0 : active_eq.value' }
                 ]
            }
        ]
    }
};