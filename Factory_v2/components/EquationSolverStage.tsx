import React, { useSyncExternalStore } from 'react';
import { MathEngine } from '../MathEngine';
import { StringVariableEntity, VariableEntity } from '../types';

interface EquationSolverStageProps {
    engine: MathEngine;
}

export const EquationSolverStage: React.FC<EquationSolverStageProps> = ({ engine }) => {
    const entities = useSyncExternalStore(engine.subscribe, engine.getSnapshot);
    
    const eqVar = entities.find(e => e.id === 'user_eq') as StringVariableEntity;
    const inputXVar = entities.find(e => e.id === 'input_x') as VariableEntity;
    
    const rawEq = eqVar ? eqVar.value : '';
    const inputX = inputXVar ? inputXVar.value : 0;

    if (!rawEq) return (
        <div className="w-full h-full flex items-center justify-center bg-slate-50 text-slate-400 font-medium italic">
            Waiting for equation input...
        </div>
    );

    const generateSteps = () => {
        const steps = [];
        let currentExpr = rawEq.replace(/x/g, `(${inputX})`);

        steps.push({
            label: 'Substitution',
            expr: currentExpr,
            desc: `Replace all 'x' with ${inputX}`,
            icon: '🔄',
            color: 'bg-blue-500 text-white'
        });

        const solvePart = (regex: RegExp, label: string, icon: string, color: string, description: string) => {
            const match = currentExpr.match(regex);
            if (match) {
                try {
                    const result = engine.evaluate(match[0]);
                    const nextExpr = currentExpr.replace(match[0], result.toString());
                    if (nextExpr !== currentExpr) {
                        steps.push({
                            label,
                            expr: nextExpr,
                            res: result.toString(),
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

        let iter = 0;
        while (iter < 15) {
            let changed = false;

            // FIX: Reordered evaluation logic to match StudioStage for correctness.
            if (!changed) {
                changed = solvePart(/(sin|cos|tan|sqrt|abs)\(-?\d+(\.\d+)?\)/, 'Functions', 'ƒ(x)', 'bg-cyan-500 text-white', 'Calculating math function values.');
            }
            if (!changed) {
                changed = solvePart(/\(([^()]+[\+\-\*\/\^][^()]+)\)/, 'Brackets', '()', 'bg-emerald-500 text-white', 'Evaluating operations inside parentheses.');
            }
            if (!changed) {
                changed = solvePart(/-?\d+(\.\d+)?\s*\^\s*-?\d+(\.\d+)?/, 'Orders', 'x²', 'bg-purple-500 text-white', 'Calculating power.');
            }
            if (!changed) {
                changed = solvePart(/-?\d+(\.\d+)?\s*[\*\/]\s*-?\d+(\.\d+)?/, 'Div/Mult', '÷×', 'bg-amber-500 text-white', 'Performing multiplication or division.');
            }
            if (!changed) {
                changed = solvePart(/-?\d+(\.\d+)?\s*[\+\-]\s*-?\d+(\.\d+)?/, 'Add/Sub', '+-', 'bg-rose-500 text-white', 'Final addition or subtraction.');
            }
            if (!changed) {
                 changed = solvePart(/(?<![a-zA-Z])\((-?\d+(\.\d+)?)\)/, 'Simplify', '()', 'bg-slate-400 text-white', 'Removing unnecessary parentheses.');
            }
            
            if (!changed) break;
            iter++;
        }

        return steps;
    };

    const steps = generateSteps();

    return (
        <div className="w-full h-full bg-slate-50 overflow-y-auto p-4 md:p-8 flex flex-col items-center">
            {/* Header Display */}
            <div className="w-full max-w-xl bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-8">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Processing Equation</span>
                    <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse delay-100"></div>
                    </div>
                </div>
                <div className="text-2xl md:text-3xl font-mono font-bold text-slate-800 text-center py-4 border-y border-slate-50">
                    f({inputX}) = <span className="text-indigo-600">{rawEq}</span>
                </div>
            </div>

            {/* Steps Vertical Timeline */}
            <div className="w-full max-w-lg space-y-4">
                {steps.map((step, idx) => (
                    <div key={idx} className="relative animate-fadeIn" style={{ animationDelay: `${idx * 150}ms` }}>
                        {idx < steps.length - 1 && (
                            <div className="absolute left-[26px] top-12 bottom-[-16px] w-0.5 bg-slate-200"></div>
                        )}
                        <div className="flex gap-4">
                            <div className={`flex-shrink-0 w-14 h-14 rounded-2xl ${step.color} shadow-lg flex items-center justify-center text-xl font-bold border-4 border-white`}>
                                {step.icon}
                            </div>
                            <div className="flex-grow pt-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Step {idx + 1}: {step.label}</span>
                                </div>
                                <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
                                    <p className="font-mono text-base md:text-lg font-bold text-slate-800 break-all">{step.expr}</p>
                                    <p className="text-[11px] text-slate-500 mt-2 italic">{step.desc}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Final Big Result */}
            <div className="w-full max-w-xl mt-12 mb-8 bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-100 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20 blur-2xl group-hover:bg-white/20 transition-colors"></div>
                <div className="relative z-10 flex flex-col items-center text-center">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60 mb-2">Machine Output</span>
                    <div className="text-5xl font-mono font-black tracking-tighter">
                        {engine.evaluate(rawEq.replace(/x/g, `(${inputX})`))}
                    </div>
                    <div className="mt-4 flex gap-4">
                        <div className="px-4 py-1.5 rounded-full bg-white/10 text-xs font-bold font-mono">X = {inputX}</div>
                        <div className="px-4 py-1.5 rounded-full bg-white/10 text-xs font-bold font-mono">Y = f(X)</div>
                    </div>
                </div>
            </div>
        </div>
    );
};