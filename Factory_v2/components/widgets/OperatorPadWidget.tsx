import React from 'react';
import { MathEngine } from '../../MathEngine';

interface OperatorPadWidgetProps {
    targetParam: string;
    engine: MathEngine;
}

export const OperatorPadWidget: React.FC<OperatorPadWidgetProps> = ({ targetParam, engine }) => {
    const buttons = [
        ['7', '8', '9', '(', ')'],
        ['4', '5', '6', '*', '/'],
        ['1', '2', '3', '+', '-'],
        ['0', '.', 'x', '^', 'C'],
        ['⌫']
    ];

    return (
        <div className="grid grid-cols-5 gap-1.5 my-4 bg-slate-100/50 p-2 rounded-xl border border-slate-200/50">
            {buttons.slice(0, 4).flat().map((btn, i) => (
                <button
                    key={i}
                    onClick={() => {
                        if (btn === 'C') {
                            engine.updateStringVariable(targetParam, '', 'set');
                        } else {
                            engine.updateStringVariable(targetParam, btn, 'append');
                        }
                    }}
                    className={`flex items-center justify-center h-10 rounded-lg font-mono font-bold text-base transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 ${
                        ['+', '-', '*', '/', '^', '(', ')'].includes(btn) 
                        ? 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
                        : btn === 'C' 
                        ? 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                        : btn === 'x'
                        ? 'bg-amber-50 text-amber-600 hover:bg-amber-100'
                        : 'bg-white text-slate-600 hover:bg-slate-50 shadow-sm border border-slate-200/50'
                    }`}
                >
                    {btn}
                </button>
            ))}
            <button
                onClick={() => engine.updateStringVariable(targetParam, '', 'backspace')}
                className="col-span-5 flex items-center justify-center h-10 rounded-lg bg-slate-200 text-slate-600 font-bold hover:bg-slate-300 transition-all active:scale-[0.98]"
            >
                ⌫ Backspace
            </button>
        </div>
    );
};