import { V2Blueprint } from '../types';

export const grade7: Record<string, V2Blueprint> = {
    '070001': {
        meta: { 
            uid: '070001', 
            syllabus_uid: 'NC07MA04',
            grade: '7', 
            chapter: '04', 
            title: 'Linear Graph Explorer', 
            description: 'Understand the relationship between m, c and the line y=mx+c.',
            keywords: ['algebra', 'graph', 'slope', 'intercept'],
            renderer: '2d'
        },
        layout: 'split-panel',
        entities: [
            { id: 'grid', type: 'grid', step: 50 },
            { id: 'm', type: 'variable', value: 1 },
            { id: 'c', type: 'variable', value: 0 },
            { id: 'line_func', type: 'function', expression: 'm * x + c', color: '#ef4444' }
        ],
        widgets: [
            { type: 'slider', id: 's_m', label: 'Slope (m)', min: -5, max: 5, step: 0.1, targetParam: 'm' },
            { type: 'slider', id: 's_c', label: 'Intercept (c)', min: -5, max: 5, step: 0.1, targetParam: 'c' },
            { type: 'metric', id: 'm_eq', label: 'Equation', expression: "'y = ' + m + 'x + ' + c" }
        ]
    },
    '070002': {
        meta: { 
            uid: '070002', 
            syllabus_uid: 'NC07MA11', 
            grade: '7', 
            chapter: '11', 
            title: 'Statistical Trends', 
            description: 'Analyze mean, median, and mode of dynamic datasets.', 
            keywords: ['statistics', 'data', 'mean', 'median', 'mode'],
            renderer: 'stats'
        },
        layout: 'split-panel',
        entities: [
            { id: 'data_str', type: 'string_variable', value: '2, 5, 5, 8, 10' }
        ],
        widgets: [
            { type: 'text_input', id: 'ti_data', label: 'Dataset', targetParam: 'data_str' },
            { type: 'metric', id: 'm_mean', label: 'Mean', expression: 'mean(data_str.value)' },
            { type: 'metric', id: 'm_median', label: 'Median', expression: 'median(data_str.value)' },
        ]
    }
};