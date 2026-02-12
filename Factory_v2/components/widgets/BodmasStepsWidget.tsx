import React from 'react';
import { MathEngine } from '../../MathEngine';
import { StringVariableEntity } from '../../types';

interface BodmasStepsWidgetProps {
    id: string;
    equationParam: string;
    inputXParam: string;
    engine: MathEngine;
}

export const BodmasStepsWidget: React.FC<BodmasStepsWidgetProps> = ({ equationParam, inputXParam, engine }) => {
    const entities = engine.getSnapshot();
    const eqVar = entities.find(e => e.id === equationParam) as StringVariableEntity;
    const inputX = engine.evaluate(inputXParam) as number;
    
    const rawEq = eqVar ? eqVar.value : '';
    if (!rawEq) return null;

    // A more pedagogical step generator that mimics a real solver reduction
    const generateSteps = () => {
        const steps = [];
        
        // 1. Substitution
        const substituted = rawEq.replace(/x/g, `(${inputX})`);
        steps.push({
            label: 'Substitution',
            content: `f(${inputX}) = ${substituted}`,
            icon: '🔄',
            color: 'bg-indigo-50 text-indigo-600',
            desc: 'We replace every "x" with our input value.'
        });

        // 2. BODMAS Logic Decomposition
        // We simulate the reduction process
        let currentExpr = substituted;

        // Helper to solve a sub-part and record it
        const solvePart = (regex: RegExp, label: string, icon: string, color: string, description: string) => {
            const match = currentExpr.match(regex);
            if (match) {
                try {
                    const result = engine.evaluate(match[0]);
                    const nextExpr = currentExpr.replace(match[0], result.toString());
                    if (nextExpr !== currentExpr) {
                        steps.push({
                            label,
                            content: `${currentExpr} → ${nextExpr}`,
                            icon,
                            color,
                            desc: description
                        });
                        currentExpr = nextExpr;
                        return true;
                    }
                } catch(e) {}
            }
            return false;
        };

        // Brackets: Detect (number + number) or similar
        // We use a simple loop to simulate solving inside out
        let iterations = 0;
        while (currentExpr.includes('(') && iterations < 5) {
            if (!solvePart(/\(([^()]+)\)/, 'Brackets', '()', 'bg-emerald-50 text-emerald-600', 'Solving the expression inside the parenthesis first.')) break;
            iterations++;
        }

        // Orders
        solvePart(/\d+\s*\^\s*\d+/, 'Orders', 'x²', 'bg-purple-50 text-purple-600', 'Calculating exponents and powers.');

        // Division / Multiplication
        solvePart(/\d+\s*[\*\/]\s*\d+/, 'Multiplication/Division', '÷×', 'bg-amber-50 text-amber-600', 'Performing multiplication or division from left to right.');

        // Addition / Subtraction
        solvePart(/\d+\s*[\+\-]\s*\d+/, 'Addition/Subtraction', '+-', 'bg-rose-50 text-rose-600', 'Finally, performing addition or subtraction.');

        // 3. Final Result
        try {
            const final = engine.evaluate(substituted);
            if (steps[steps.length - 1]?.content !== final.toString()) {
                steps.push({
                    label: 'Final Evaluation',
                    content: `Result: ${final}`,
                    icon: '✨',
                    color: 'bg-emerald-600 text-white',
                    desc: 'The machine has completed the operation sequence.'
                });
            }
        } catch(e) {}

        return steps;
    };

    const steps = generateSteps();

    return (
        <div className="space-y-4 mt-2">
            <div className="flex flex-col gap-3">
                {steps.map((step, idx) => (
                    <div key={idx} className="group relative">
                        {/* Connecting Line */}
                        {idx < steps.length - 1 && (
                            <div className="absolute left-6 top-10 w-0.5 h-8 bg-slate-100 -z-10 group-hover:bg-indigo-100 transition-colors"></div>
                        )}
                        
                        <div className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all animate-fadeIn" style={{ animationDelay: `${idx * 100}ms` }}>
                            <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${step.color} flex items-center justify-center text-xl font-bold shadow-sm border border-current/10`}>
                                {step.icon}
                            </div>
                            <div className="flex-grow">
                                <div className="flex items-center justify-between mb-1">
                                    <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{step.label}</h5>
                                    <span className="text-[9px] font-bold text-slate-300 font-mono">STEP {idx + 1}</span>
                                </div>
                                <p className="font-mono text-sm font-bold text-slate-800 break-all leading-relaxed">
                                    {step.content}
                                </p>
                                <p className="text-[11px] text-slate-400 mt-1 italic leading-tight">
                                    {step.desc}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-6 bg-slate-900 rounded-3xl text-white shadow-2xl relative overflow-hidden group mt-6">
                {/* Visual "Machine" elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-emerald-500/10 rounded-full -ml-12 -mb-12 blur-xl"></div>
                
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="flex gap-1">
                            <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></div>
                            <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse [animation-delay:200ms]"></div>
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse [animation-delay:400ms]"></div>
                        </div>
                        <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Output Value</h5>
                    </div>
                    
                    <div className="flex items-baseline gap-3">
                        <span className="text-4xl font-mono font-black tracking-tighter text-indigo-400">y =</span>
                        <span className="text-5xl font-mono font-black tracking-tighter text-white">
                            {engine.evaluate(rawEq.replace(/x/g, `(${inputX})`))}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};