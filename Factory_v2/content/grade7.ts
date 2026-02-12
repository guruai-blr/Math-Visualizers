import { V2Blueprint } from '../types';

export const grade7: Record<string, V2Blueprint> = {
    'NC07MA04': {
        meta: { uid: 'NC07MA04', grade: '7', chapter: '04', title: 'Linear Equations', description: 'Explore the equation of a line, y = mx + c. Adjust the slope (m) and the y-intercept (c) to see how the line changes.' },
        layout: 'split-panel',
        entities: [
            { id: 'grid', type: 'grid', step: 50 },
            { id: 'm', type: 'variable', value: 1 },
            { id: 'c', type: 'variable', value: 0 },
            { id: 'line_func', type: 'function', expression: 'm * x + c', color: '#ef4444' }
        ],
        widgets: [
            { type: 'slider', id: 's_m', label: 'Slope (m)', min: -5, max: 5, step: 0.1, targetParam: 'm' },
            { type: 'slider', id: 's_c', label: 'Y-Intercept (c)', min: -5, max: 5, step: 0.1, targetParam: 'c' },
            { type: 'separator', id: 'sep1' },
            { type: 'metric', id: 'm_eq', label: 'Equation', expression: "'y = ' + m + 'x + ' + c" }
        ]
    },
    'NC07MA05': {
        meta: { uid: 'NC07MA05', grade: '7', chapter: '05', title: 'Vertically Opposite Angles', description: 'Drag handle A or C to intersect lines and prove that opposite angles remain identical.' },
        layout: 'split-panel',
        entities: [
            { id: 'B', type: 'point', x: 250, y: 250, behavior: 'static', label: "'B'" },
            { id: 'A', type: 'point', x: 100, y: 350, behavior: 'draggable', label: "'A'" },
            { id: 'C', type: 'point', x: 100, y: 150, behavior: 'draggable', label: "'C'" },
            // Mirror points for pedagogical lines
            { id: 'X', type: 'computed_point', xExpression: 'B.x - (A.x - B.x)', yExpression: 'B.y - (A.y - B.y)', label: "'X'" },
            { id: 'Z', type: 'computed_point', xExpression: 'B.x - (C.x - B.x)', yExpression: 'B.y - (C.y - B.y)', label: "'Z'" },
            { id: 'L_AX', type: 'line', p1: 'A', p2: 'X', color: '#6366f1' },
            { id: 'L_CZ', type: 'line', p1: 'C', p2: 'Z', color: '#f43f5e' },
            // Angles
            { id: 'lab1', type: 'text', x: 0, y: 0, xExpression: 'B.x - 30', yExpression: 'B.y + 5', content: "'∠ABC'", color: '#6366f1' },
            { id: 'lab2', type: 'text', x: 0, y: 0, xExpression: 'B.x + 30', yExpression: 'B.y - 5', content: "'∠XBZ'", color: '#f43f5e' },
        ],
        widgets: [
            { type: 'group', id: 'grp_ang', label: 'Angle Measures', children: [
                { type: 'metric', id: 'ang1', label: 'Angle ABC', expression: 'round(abs(atan2(B.y - A.y, A.x - B.x) - atan2(B.y - C.y, C.x - B.x)) * 180 / PI)' },
                { type: 'metric', id: 'ang2', label: 'Angle XBZ', expression: 'round(abs(atan2(B.y - X.y, X.x - B.x) - atan2(B.y - Z.y, Z.x - B.x)) * 180 / PI)' },
                { type: 'text', id: 'txt_proof', content: "'Angle ABC and XBZ are always equal.'", style: 'success' }
            ]}
        ]
    },
    'NC07MA11': {
        meta: { 
            uid: 'NC07MA11', 
            grade: '7', 
            chapter: '11', 
            title: 'Dynamic Dataset Analysis', 
            description: 'Enter data to see central tendencies.', 
            renderer: 'stats'
        },
        layout: 'split-panel',
        entities: [
            { id: 'data_str', type: 'string_variable', value: '2, 5, 5, 8, 10' }
        ],
        widgets: [
            { type: 'text_input', id: 'ti_data', label: 'Data', targetParam: 'data_str' },
            { type: 'group', id: 'grp_measures', label: 'Analysis', children: [
                { type: 'metric', id: 'm_mean', label: 'Mean', expression: 'mean(data_str.value)' },
                { type: 'metric', id: 'm_median', label: 'Median', expression: 'median(data_str.value)' },
                { type: 'metric', id: 'm_mode', label: 'Mode', expression: 'mode(data_str.value)' },
            ]}
        ]
    },
    'NC07MA13': {
        meta: { uid: 'NC07MA13', grade: '7', chapter: '13', title: 'Unfolding Nets', description: 'Transition between a 3D solid and its 2D net layout.', renderer: 'net' },
        layout: 'split-panel',
        entities: [
            { id: 'fold', type: 'variable', value: 0 },
            { id: 'shape', type: 'variable', value: 1 }
        ],
        widgets: [
            { type: 'slider', id: 's_fold', label: 'Unfold / Fold', min: 0, max: 100, step: 1, targetParam: 'fold' },
            { type: 'button_group', id: 'bg_net', targetParam: 'shape', options: [{label: 'Cube', value: 1}, {label: 'Pyramid', value: 2}] }
        ]
    }
};