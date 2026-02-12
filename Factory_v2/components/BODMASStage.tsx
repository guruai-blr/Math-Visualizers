import React, { useSyncExternalStore } from 'react';
import { MathEngine } from '../MathEngine';
import { StringVariableEntity } from '../types';

interface BODMASStageProps {
    engine: MathEngine;
}

export const BODMASStage: React.FC<BODMASStageProps> = ({ engine }) => {
    const entities = useSyncExternalStore(engine.subscribe, engine.getSnapshot);
    
    const eqVar = entities.find(e => e.id === 'active_eq') as StringVariableEntity;
    const rawEq = (eqVar?.value || '').trim();

    const generateSteps = () => {
        if (!rawEq) return [];
        
        // Strict check: No variables allowed for this visualizer
        if (/[a-zA-Z]/.test(rawEq)) {
            return [{
                label: 'Error',
                expr: 'Variables not allowed',
                desc: 'This explainer is for numerical expressions only. Please remove all letters.',
                icon: '❌',
                color: 'bg-rose-600 text-white'
            }];
        }

        const steps = [];
        let currentExpr = rawEq;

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
        while (iter < 20) {
            let changed = false;

            // 1. Brackets (recursive inner groups first)
            if (!changed) {
                changed = solvePart(/\(([^()]+[\+\-\*\/\^][^()]+)\)/, 'Brackets', '()', 'bg-emerald-500 text-white', 'Evaluating expression inside the inner-most parenthesis.');
            }
            // 2. Orders (powers)
            if (!changed) {
                changed = solvePart(/\d+(\.\d+)?\s*\^\s*\d+(\.\d+)?/, 'Orders', 'xⁿ', 'bg-purple-500 text-white', 'Calculating exponents/powers.');
            }
            // 3. Division / Multiplication (left-to-right)
            if (!changed) {
                changed = solvePart(/\d+(\.\d+)?\s*[\*\/]\s*\d+(\.\d+)?/, 'Div/Mult', '÷×', 'bg-amber-500 text-white', 'Performing multiplication or division from left to right.');
            }
            // 4. Addition / Subtraction (left-to-right)
            if (!changed) {
                changed = solvePart(/\d+(\.\d+)?\s*[\+\-]\s*\d+(\.\d+)?/, 'Add/Sub', '+-', 'bg-rose-500 text-white', 'Performing final addition or subtraction.');
            }
            // 5. Simplify Brackets (remove if only a number remains)
            if (!changed) {
                 changed = solvePart(/\(([-+]?\d+(\.\d+)?)\)/, 'Simplify', '()', 'bg-slate-400 text-white', 'Removing solved parentheses.');
            }
            
            if (!changed) break;
            iter++;
        }

        return steps;
    };

    const steps = generateSteps();

    return (
        <div className="w-full h-full bg-slate-50 flex flex-col overflow-hidden">
            {/* Header / Problem Display */}
            <div className="shrink-0 bg-white p-6 border-b border-slate-200 shadow-sm flex items-center justify-between">
                <div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Numerical Expression</span>
                    <h2 className="text-2xl font-mono font-bold text-slate-800 break-all">{rawEq || "Enter expression..."}</h2>
                </div>
                <div className="hidden md:flex flex-col items-end">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Final Result</span>
                    <span className="text-2xl font-mono font-black text-indigo-600">
                        {rawEq ? engine.evaluate(rawEq) : '---'}
                    </span>
                </div>
            </div>

            {/* Steps Container */}
            <div className="flex-grow overflow-y-auto p-6 space-y-4">
                {steps.length === 0 && rawEq ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 italic">
                        No operations to perform.
                    </div>
                ) : steps.length === 0 && !rawEq ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-300">
                        <svg className="w-12 h-12 mb-2 opacity-20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 7l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        <p className="text-sm font-medium">Input a complex expression in the control panel</p>
                    </div>
                ) : (
                    <div className="max-w-2xl mx-auto space-y-4 pb-8">
                        {steps.map((step, idx) => (
                            <div key={idx} className="relative flex gap-5 animate-fadeIn" style={{ animationDelay: `${idx * 80}ms` }}>
                                {idx < steps.length - 1 && (
                                    <div className="absolute left-[20px] top-10 bottom-[-16px] w-0.5 bg-slate-200"></div>
                                )}
                                <div className={`shrink-0 w-10 h-10 rounded-xl ${step.color} shadow-sm flex items-center justify-center text-[10px] font-black z-10`}>
                                    {step.icon}
                                </div>
                                <div className="flex-grow pb-4 border-b border-slate-100 last:border-0">
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Step {idx + 1}: {step.label}</span>
                                    </div>
                                    <p className="font-mono text-base font-bold text-slate-800 break-all">{step.expr}</p>
                                    <p className="text-[11px] text-slate-500 italic mt-1 leading-tight">{step.desc}</p>
                                </div>
                            </div>
                        ))}

                        <div className="mt-8 bg-indigo-600 rounded-3xl p-6 text-white shadow-xl shadow-indigo-100 relative overflow-hidden group">
                             <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 blur-xl"></div>
                             <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60 block mb-2">Conclusion</span>
                             <div className="text-3xl font-mono font-black tracking-tighter">
                                Result = {engine.evaluate(rawEq)}
                             </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};