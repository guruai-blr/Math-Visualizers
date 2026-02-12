import { V2Blueprint } from '../types';

export const grade6: Record<string, V2Blueprint> = {
    '060001': {
        meta: { 
            uid: '060001', 
            syllabus_uid: 'NC06MA01',
            grade: '6', 
            chapter: '01', 
            title: 'Decimal Place Value', 
            description: 'Decompose numbers into hundreds, tens, ones, and decimals.',
            keywords: ['place value', 'decimals', 'expansion'],
            renderer: '2d'
        },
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
            { id: 'lab_h', type: 'text', x: 100, y: 215, content: "'Hundreds'", fontSize: 12, color: '#64748b'},
            { id: 'lab_t', type: 'text', x: 160, y: 215, content: "'Tens'", fontSize: 12, color: '#64748b'},
            { id: 'lab_o', type: 'text', x: 220, y: 215, content: "'Ones'", fontSize: 12, color: '#64748b'},
            { id: 'lab_d', type: 'text', x: 280, y: 215, content: "'Tenths'", fontSize: 12, color: '#64748b'},
            { id: 'lab_c', type: 'text', x: 340, y: 215, content: "'Hundredths'", fontSize: 12, color: '#64748b'},
        ],
        widgets: [
            { type: 'slider', id: 's_h', label: 'Hundreds', min: 0, max: 9, step: 1, targetParam: 'h' },
            { type: 'slider', id: 's_t', label: 'Tens', min: 0, max: 9, step: 1, targetParam: 't' },
            { type: 'slider', id: 's_o', label: 'Ones', min: 0, max: 9, step: 1, targetParam: 'o' },
            { type: 'slider', id: 's_d', label: 'Tenths', min: 0, max: 9, step: 1, targetParam: 'd' },
            { type: 'slider', id: 's_c', label: 'Hundredths', min: 0, max: 9, step: 1, targetParam: 'c' },
            { type: 'separator', id: 'sep'},
            { type: 'metric', id: 'm_val', label: 'Total Value', expression: 'h * 100 + t * 10 + o + d / 10 + c / 100' },
        ]
    },
    '060002': {
        meta: {
            uid: '060002',
            syllabus_uid: 'NC06MA02',
            grade: '6',
            chapter: '02',
            title: 'Number Line Operations',
            description: 'Visualize addition and subtraction on a horizontal scale.',
            keywords: ['number line', 'integers', 'addition', 'subtraction'],
            renderer: 'number_line'
        },
        layout: 'split-panel',
        entities: [
            { id: 'start_num', type: 'variable', value: 2 },
            { id: 'op_num', type: 'variable', value: 5 },
        ],
        widgets: [
            { type: 'slider', id: 's_start', label: 'Start', min: -10, max: 10, step: 1, targetParam: 'start_num' },
            { type: 'slider', id: 's_op', label: 'Jump', min: -10, max: 10, step: 1, targetParam: 'op_num' },
            { type: 'metric', id: 'm_result', label: 'Result', expression: 'start_num + op_num' },
        ]
    },
    '060003': {
        meta: {
            uid: '060003',
            syllabus_uid: 'NC06MA04',
            grade: '6',
            chapter: '04',
            title: 'Triangle Explorer',
            description: 'Drag vertices to classify triangles by angles and sides.',
            keywords: ['geometry', 'triangle', 'angles', 'classification'],
            renderer: '2d'
        },
        layout: 'split-panel',
        entities: [
            { id: 'A', type: 'point', x: 250, y: 100, behavior: 'draggable', label: "'A'" },
            { id: 'B', type: 'point', x: 100, y: 350, behavior: 'draggable', label: "'B'" },
            { id: 'C', type: 'point', x: 400, y: 350, behavior: 'draggable', label: "'C'" },
            { id: 'poly', type: 'polygon', points: ['A', 'B', 'C'], fillColor: '#3b82f633', strokeColor: '#3b82f6' }
        ],
        widgets: [
            { type: 'metric', id: 'angA', label: '∠A', expression: 'angle(B,A,C)' },
            { type: 'metric', id: 'angB', label: '∠B', expression: 'angle(A,B,C)' },
            { type: 'metric', id: 'angC', label: '∠C', expression: 'angle(A,C,B)' },
            { type: 'separator', id: 's1' },
            { type: 'metric', id: 'typeSide', label: 'Type', expression: '(abs(distance(A,B)-distance(B,C))<5&&abs(distance(B,C)-distance(C,A))<5)?"Equilateral":"Scalene"' },
        ]
    }
};