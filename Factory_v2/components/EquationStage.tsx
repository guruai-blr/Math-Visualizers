import React, { useSyncExternalStore } from 'react';
import { MathEngine } from '../MathEngine';

interface EquationStageProps {
    engine: MathEngine;
}

export const EquationStage: React.FC<EquationStageProps> = ({ engine }) => {
    // Subscribe to engine for live updates
    useSyncExternalStore(engine.subscribe, engine.getSnapshot);

    const steps = engine.blueprint.steps || [];

    return (
        <div className="w-full h-full bg-slate-50 p-6 md:p-10 overflow-y-auto">
            <div className="max-w-md mx-auto">
                <h3 className="text-xl font-bold text-slate-800 mb-2">Step-by-Step Solution</h3>
                <div className="space-y-8 mt-6">
                    {steps.map((step, index) => {
                        const showStep = step.condition ? engine.evaluateCondition(step.condition) : true;
                        if (!showStep) return null;

                        return (
                            <div key={step.id} className="relative flex gap-5 animate-fadeIn" style={{ animationDelay: `${index * 120}ms` }}>
                                {/* Timeline vertical line */}
                                {index < steps.length - 1 && (
                                    <div className="absolute left-5 top-10 bottom-[-32px] w-0.5 bg-slate-200"></div>
                                )}
                                
                                {/* Step Number Circle */}
                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-200 text-slate-600 font-bold text-sm flex items-center justify-center z-10 border-4 border-slate-50">
                                    {index + 1}
                                </div>
                                
                                {/* Step Content */}
                                <div className="flex-grow pb-4">
                                    <p className="text-sm text-slate-500 font-medium mb-2">
                                        {engine.evaluate(step.description)}
                                    </p>
                                    <div className="font-mono text-lg font-bold text-indigo-700 bg-white p-4 rounded-xl text-center tracking-wider shadow-sm border border-slate-200">
                                        {engine.evaluate(step.equation)}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};