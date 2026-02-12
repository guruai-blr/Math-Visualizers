import { V2Blueprint } from '../types';

export const grade6: Record<string, V2Blueprint> = {
    'NC06MA01': {
        meta: { uid: 'NC06MA01', grade: '6', chapter: '01', title: 'Decimal Place Value', description: 'Explore the building blocks of numbers.' },
        layout: 'split-panel',
        entities: [
            { id: 'h', type: 'variable', value: 1 },
            { id: 't', type: 'variable', value: 2 },
            { id: 'o', type: 'variable', value: 3 },
            { id: 'd', type: 'variable', value: 4 },
            { id: 'c', type: 'variable', value: 5 },
            { id: 'txt_h', type: 'text', x: 100, y: 250, content: 'h', fontSize: 40, color: '#1e3a8a'},
            { id: 'txt_t', type: 'text', x: 160, y: 250, content: 't', fontSize: 40, color: '#1e40af'},
            { id: 'txt_o', type: 'text', x: 220, y: 250, content: 'o', fontSize: 40, color: '#1d4ed8'},
            { id: 'txt_dot', type: 'text', x: 250, y: 250, content: "'.'", fontSize: 40, color: '#64748b'},
            { id: 'txt_d', type: 'text', x: 280, y: 250, content: 'd', fontSize: 40, color: '#2563eb'},
            { id: 'txt_c', type: 'text', x: 340, y: 250, content: 'c', fontSize: 40, color: '#3b82f6'},
        ],
        widgets: [
            { type: 'group', id: 'g1', label: 'Digit Control', children: [
                { type: 'slider', id: 's_h', label: 'Hundreds', min: 0, max: 9, step: 1, targetParam: 'h' },
                { type: 'slider', id: 's_t', label: 'Tens', min: 0, max: 9, step: 1, targetParam: 't' },
                { type: 'slider', id: 's_o', label: 'Ones', min: 0, max: 9, step: 1, targetParam: 'o' },
                { type: 'slider', id: 's_d', label: 'Tenths', min: 0, max: 9, step: 1, targetParam: 'd' },
                { type: 'slider', id: 's_c', label: 'Hundredths', min: 0, max: 9, step: 1, targetParam: 'c' },
            ]},
            { type: 'group', id: 'g2', label: 'Numeric Evaluation', children: [
                { type: 'metric', id: 'm_val', label: 'Total Value', expression: 'h * 100 + t * 10 + o + d / 10 + c / 100' },
            ]}
        ]
    },
    'NC06MA02': {
        meta: { uid: 'NC06MA02', grade: '6', chapter: '02', title: 'Number Line', description: 'Jump along the scale to visualize addition.', renderer: 'number_line' },
        layout: 'split-panel',
        entities: [
            { id: 'start_num', type: 'variable', value: 2 },
            { id: 'op_num', type: 'variable', value: 5 },
        ],
        widgets: [
            { type: 'slider', id: 's_start', label: 'Starting point', min: -10, max: 10, step: 1, targetParam: 'start_num' },
            { type: 'slider', id: 's_op', label: 'Jump size', min: -10, max: 10, step: 1, targetParam: 'op_num' },
            { type: 'metric', id: 'm_result', label: 'Landing Position', expression: 'start_num + op_num' },
        ]
    },
    'NC06MA03': {
        meta: { uid: 'NC06MA03', grade: '6', chapter: '03', title: 'Prime Factor Trees', description: 'Break down composite numbers into their prime components using factor trees.', renderer: 'prime' },
        layout: 'split-panel',
        entities: [
            { id: 'num_input', type: 'variable', value: 24 },
            { id: 'result_str', type: 'string_variable', value: '' }
        ],
        widgets: [
            { type: 'group', id: 'g_prime', label: 'Factorization Control', children: [
                { type: 'input', id: 'i_num', label: 'Number to Factor', targetParam: 'num_input' },
                { type: 'text', id: 't_res', content: "'Prime Factorization: ' + result_str.value", style: 'success' }
            ]}
        ]
    },
    'NC06MA03_SIEVE': {
        meta: { uid: 'NC06MA03_SIEVE', grade: '6', chapter: '03', title: 'Sieve of Eratosthenes', description: 'Discover prime numbers by systematically removing multiples of composite numbers.', renderer: 'sieve' },
        layout: 'split-panel',
        entities: [
            { id: 'step', type: 'variable', value: 1 },
        ],
        widgets: [
            { type: 'group', id: 'g_sieve', label: 'Algorithm Steps', children: [
                { type: 'text', id: 't1', content: "'Step 1: Mark all multiples of 2 (except 2).'", style: 'instruction', condition: 'step === 1' },
                { type: 'text', id: 't2', content: "'Step 2: Mark all multiples of 3 (except 3).'", style: 'instruction', condition: 'step === 2' },
                { type: 'text', id: 't3', content: "'Step 3: Mark all multiples of 5 (except 5).'", style: 'instruction', condition: 'step === 3' },
                { type: 'slider', id: 's_step', label: 'Process Primes', min: 1, max: 4, step: 1, targetParam: 'step' }
            ]}
        ]
    },
    'NC06MA05': {
        meta: { uid: 'NC06MA05', grade: '6', chapter: '05', title: 'Solid Shape Explorer', description: 'Rotate and explore 3D solids to verify Euler\'s formula (F + V - E = 2).', renderer: '3d' },
        layout: 'split-panel',
        entities: [
            { id: 'shapeType', type: 'variable', value: 1 },
            { id: 'r', type: 'variable', value: 5 },
            { id: 'h', type: 'variable', value: 5 },
        ],
        widgets: [
            { type: 'group', id: 'grp_shapes', label: 'Select Solid', children: [
                { type: 'button_group', id: 'bg_shape', targetParam: 'shapeType', options: [{label: 'Cylinder', value: 1}, {label: 'Sphere', value: 2}, {label: 'Cone', value: 3}] }
            ]},
            { type: 'group', id: 'grp_props', label: 'Properties', children: [
                { type: 'metric', id: 'm_faces', label: 'Faces (F)', expression: 'shapeType === 1 ? 3 : (shapeType === 2 ? 1 : 2)' },
                { type: 'metric', id: 'm_edges', label: 'Edges (E)', expression: 'shapeType === 1 ? 2 : (shapeType === 2 ? 0 : 1)' },
                { type: 'metric', id: 'm_verts', label: 'Vertices (V)', expression: 'shapeType === 1 ? 0 : (shapeType === 2 ? 0 : 1)' }
            ]}
        ]
    },
    'NC06MA07': {
        meta: { uid: 'NC06MA07', grade: '6', chapter: '07', title: 'Fraction Wall', description: 'Visually compare and add fractions using colored bars.', renderer: 'fraction_wall' },
        layout: 'split-panel',
        entities: [
            { id: 'selection', type: 'string_variable', value: '' },
            { id: 'sum', type: 'variable', value: 0 },
        ],
        widgets: [
            { type: 'group', id: 'grp_info', label: 'Expression Builder', children: [
                { type: 'text', id: 'txt_s', content: "selection.value === '' ? 'Select bars to start...' : selection.value", style: 'instruction' },
                { type: 'metric', id: 'm_total', label: 'Decimal Sum', expression: 'sum' }
            ]}
        ]
    },
    'NC06MA10': {
        meta: { uid: 'NC06MA10', grade: '6', chapter: '10', title: 'Rectangle Geometry', description: 'Drag the blue handle to resize and observe area vs perimeter.' },
        layout: 'split-panel',
        entities: [
            { id: 'grid', type: 'grid', step: 50 },
            { id: 'Origin', type: 'point', x: 100, y: 100, behavior: 'static' },
            { id: 'Handle', type: 'point', x: 350, y: 250, behavior: 'draggable', label: "'Handle'" },
            { id: 'Corner_X', type: 'computed_point', xExpression: 'Handle.x', yExpression: 'Origin.y' },
            { id: 'Corner_Y', type: 'computed_point', xExpression: 'Origin.x', yExpression: 'Handle.y' },
            { id: 'Rect', type: 'polygon', points: ['Origin', 'Corner_X', 'Handle', 'Corner_Y'], fillColor: '#3b82f622', strokeColor: '#3b82f6' }
        ],
        widgets: [
            { type: 'group', id: 'dim', label: 'Geometric Info', children: [
                { type: 'metric', id: 'l', label: 'Length', expression: 'abs(Handle.x - Origin.x)/50', unit: 'u' },
                { type: 'metric', id: 'w', label: 'Width', expression: 'abs(Handle.y - Origin.y)/50', unit: 'u' },
                { type: 'separator', id: 'sep' },
                { type: 'metric', id: 'p', label: 'Perimeter', expression: '2 * (abs(Handle.x - Origin.x)/50 + abs(Handle.y - Origin.y)/50)', unit: 'u' },
                { type: 'metric', id: 'a', label: 'Area', expression: '(abs(Handle.x - Origin.x)/50) * (abs(Handle.y - Origin.y)/50)', unit: 'u²' }
            ]}
        ]
    },
    'NC06MA11': {
        meta: { uid: 'NC06MA11', grade: '6', chapter: '11', title: 'Matchstick Patterns', description: 'Visualize algebraic patterns by building shapes from matches.', renderer: 'pattern' },
        layout: 'split-panel',
        entities: [
            { id: 'x', type: 'variable', value: 1 },
        ],
        widgets: [
            { type: 'group', id: 'g1', label: 'Pattern Builder', children: [
                { type: 'slider', id: 'sx', label: 'Number of Shapes (x)', min: 1, max: 10, step: 1, targetParam: 'x' },
                { type: 'metric', id: 'm_rule', label: 'Matchsticks Required', expression: '3 * x + 1' },
                { type: 'text', id: 'info', content: "'Formula: 3x + 1'", style: 'success' }
            ]}
        ]
    }
};