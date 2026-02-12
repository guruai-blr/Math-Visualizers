import React from 'react';

export const AxisLabels: React.FC = () => {
    // Stage is 500x500, center is 250,250. 1 unit = 5px.
    // Ticks every 10 units (50px).
    const ticks = [-40, -30, -20, -10, 10, 20, 30, 40];
    
    return (
        <g className="pointer-events-none select-none">
            {/* Main Axes - Made bolder as requested */}
            <line x1="0" y1="250" x2="500" y2="250" stroke="#64748b" strokeWidth="2.5" />
            <line x1="250" y1="0" x2="250" y2="500" stroke="#64748b" strokeWidth="2.5" />
            
            {/* Origin */}
            <text x="258" y="268" fontSize="12" fill="#475569" className="font-mono font-black">0</text>
            
            {/* X-Axis Ticks */}
            {ticks.map(val => (
                <g key={`x-${val}`}>
                    <line x1={250 + val * 5} y1="245" x2={250 + val * 5} y2="255" stroke="#94a3b8" strokeWidth="1" />
                    <text x={250 + val * 5} y="270" fontSize="10" fill="#94a3b8" textAnchor="middle" className="font-mono font-bold">{val}</text>
                </g>
            ))}

            {/* Y-Axis Ticks */}
            {ticks.map(val => (
                <g key={`y-${val}`}>
                    <line x1="245" y1={250 - val * 5} x2="255" y2={250 - val * 5} stroke="#94a3b8" strokeWidth="1" />
                    <text x="240" y={250 - val * 5 + 4} fontSize="10" fill="#94a3b8" textAnchor="end" className="font-mono font-bold">{val}</text>
                </g>
            ))}

            {/* Labels - Increased size and improved positioning */}
            <text x="490" y="235" fontSize="14" fill="#334155" textAnchor="end" className="font-black italic uppercase tracking-tighter">x - Axis</text>
            <text x="265" y="20" fontSize="14" fill="#334155" className="font-black italic uppercase tracking-tighter">y - Axis</text>
        </g>
    );
};