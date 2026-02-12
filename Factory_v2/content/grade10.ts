import { V2Blueprint } from '../types';

export const grade10: Record<string, V2Blueprint> = {
    'NC10MA04': {
        meta: { uid: 'NC10MA04', grade: '10', chapter: '04', title: 'Quadratic Formula', description: 'Solve ax² + bx + c = 0.', renderer: 'equation' },
        layout: 'split-panel',
        entities: [
            { id: 'a', type: 'variable', value: 1 },
            { id: 'b', type: 'variable', value: -3 },
            { id: 'c', type: 'variable', value: 2 }
        ],
        steps: [
            { id: 's1', equation: "a + 'x² + ' + b + 'x + ' + c + ' = 0'", description: "'Equation'" },
            { id: 's2', equation: "'Δ = ' + (b**2 - 4*a*c)", description: "'Discriminant'" },
            { id: 's3', equation: "'x₁ = ' + ((-b + sqrt(b**2 - 4*a*c)) / (2*a))", description: "'Root'", condition: '(b*b - 4*a*c) >= 0' }
        ],
        widgets: [
            { type: 'slider', id: 's_a', label: 'a', min: -5, max: 5, step: 1, targetParam: 'a' },
            { type: 'slider', id: 's_b', label: 'b', min: -10, max: 10, step: 1, targetParam: 'b' },
            { type: 'slider', id: 's_c', label: 'c', min: -10, max: 10, step: 1, targetParam: 'c' }
        ]
    },
    'NC10MA11': {
        meta: { uid: 'NC10MA11', grade: '10', chapter: '11', title: 'Pizza Sector Area', description: 'Adjust angle/radius for circle sectors.', renderer: 'sector' },
        layout: 'split-panel',
        entities: [
            { id: 'radius', type: 'variable', value: 5 },
            { id: 'theta', type: 'variable', value: 45 },
        ],
        widgets: [
            { type: 'slider', id: 's_r', label: 'Radius', min: 1, max: 10, step: 0.1, targetParam: 'radius' },
            { type: 'slider', id: 's_t', label: 'Angle', min: 1, max: 360, step: 1, targetParam: 'theta' }
        ]
    },
    'NC10MA12': {
        meta: { 
            uid: 'NC10MA12', 
            grade: '10', 
            chapter: '12', 
            title: 'Cone Explorer', 
            description: 'Explore the geometry of a right circular cone. Adjust the radius (r) and height (h) to see how they impact the volume and surface area.', 
            renderer: '3d' 
        },
        layout: 'split-panel',
        entities: [
            { id: 'shapeType', type: 'variable', value: 3 }, // Type 3 is Cone in Stage3D
            { id: 'r', type: 'variable', value: 4 }, // Base Radius
            { id: 'h', type: 'variable', value: 8 }, // Height
        ],
        widgets: [
            { type: 'group', id: 'grp_dims', label: 'Dimensions', children: [
                { type: 'slider', id: 's_r', label: 'Base Radius (r)', min: 1, max: 8, step: 0.1, targetParam: 'r' },
                { type: 'slider', id: 's_h', label: 'Height (h)', min: 1, max: 12, step: 0.1, targetParam: 'h' },
            ]},
            { type: 'group', id: 'grp_calc', label: 'Properties & Formulas', children: [
                { type: 'metric', id: 'm_slant', label: 'Slant Height (l)', expression: 'sqrt(h^2 + r^2)', unit: 'u' },
                { type: 'metric', id: 'm_vol', label: 'Volume (V)', expression: '(1/3) * PI * r^2 * h', unit: 'u³' },
                { type: 'metric', id: 'm_csa', label: 'Curved Surface Area', expression: 'PI * r * sqrt(h^2 + r^2)', unit: 'u²' },
                { type: 'metric', id: 'm_tsa', label: 'Total Surface Area', expression: 'PI * r * (r + sqrt(h^2 + r^2))', unit: 'u²' }
            ]}
        ]
    }
};