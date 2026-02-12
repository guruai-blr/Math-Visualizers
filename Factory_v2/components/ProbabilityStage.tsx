import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { MathEngine } from '../MathEngine';
import { VariableEntity } from '../types';

const Chart = (window as any).Chart;

interface ProbabilityStageProps {
    engine: MathEngine;
}

type SimulationResult = {
    counts: Record<string, number>;
    total: number;
};

export const ProbabilityStage: React.FC<ProbabilityStageProps> = ({ engine }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const chartRef = useRef<any>(null);

    const [simResult, setSimResult] = useState<SimulationResult | null>(null);
    const [isRunning, setIsRunning] = useState(false);

    const entities = useSyncExternalStore(engine.subscribe, engine.getSnapshot);

    const simType = (entities.find(e => e.id === 'sim_type') as VariableEntity)?.value || 1;
    const numTrials = (entities.find(e => e.id === 'num_trials') as VariableEntity)?.value || 100;

    const runSimulation = () => {
        setIsRunning(true);
        
        setTimeout(() => { // Simulate async work
            const newCounts: Record<string, number> = {};
            if (simType === 1) { // Coin
                newCounts['Heads'] = 0;
                newCounts['Tails'] = 0;
                for (let i = 0; i < numTrials; i++) {
                    if (Math.random() < 0.5) newCounts['Heads']++;
                    else newCounts['Tails']++;
                }
            } else { // Die
                for(let i=1; i<=6; i++) newCounts[i.toString()] = 0;
                for (let i = 0; i < numTrials; i++) {
                    const roll = Math.floor(Math.random() * 6) + 1;
                    newCounts[roll.toString()]++;
                }
            }
            setSimResult({ counts: newCounts, total: numTrials });
            setIsRunning(false);
        }, 300); // Small delay for UX
    };

    useEffect(() => {
        if (!canvasRef.current || !Chart || !simResult) return;

        const ctx = canvasRef.current.getContext('2d');
        if (!ctx) return;

        if (chartRef.current) {
            chartRef.current.destroy();
        }
        
        const labels = Object.keys(simResult.counts);
        const data = Object.values(simResult.counts);
        
        const theoreticalProb = simType === 1 ? 0.5 : 1/6;
        const theoreticalData = Array(labels.length).fill(simResult.total * theoreticalProb);

        chartRef.current = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Experimental',
                        data: data,
                        backgroundColor: 'rgba(59, 130, 246, 0.6)',
                        borderColor: 'rgba(59, 130, 246, 1)',
                        borderWidth: 2,
                    },
                    {
                        label: 'Theoretical',
                        data: theoreticalData,
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        borderColor: 'rgba(239, 68, 68, 1)',
                        borderWidth: 2,
                        type: 'line',
                        pointRadius: 0,
                        borderDash: [6, 6]
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true, title: { display: true, text: 'Frequency' } },
                    x: { grid: { display: false } }
                },
                plugins: {
                    title: { display: true, text: `Results after ${simResult.total} Trials`, font: { size: 16 } },
                    legend: { position: 'bottom' }
                }
            }
        });

        return () => {
            if (chartRef.current) chartRef.current.destroy();
        };
    }, [simResult, simType]);

    return (
        <div className="w-full h-full bg-slate-50 flex flex-col p-4 gap-4">
            <div className="flex-grow relative min-h-0">
                {simResult ? (
                    <canvas ref={canvasRef}></canvas>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-slate-400 text-center">
                        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                            <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z" /></svg>
                        </div>
                        <h3 className="font-bold">Ready to Run Simulation</h3>
                        <p className="text-sm">Configure the experiment and press the button below.</p>
                    </div>
                )}
            </div>
            <div className="shrink-0 flex flex-col items-center gap-4">
                <button 
                    onClick={runSimulation}
                    disabled={isRunning}
                    className="w-full max-w-sm py-3 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 transition-all active:scale-95 flex items-center justify-center gap-3 group disabled:bg-slate-300 disabled:cursor-not-allowed"
                >
                    {isRunning ? (
                         <>
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Running...
                         </>
                    ) : (
                        <>
                            <svg className="w-5 h-5 group-hover:rotate-12 transition-transform" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" /></svg>
                            Run Simulation
                        </>
                    )}
                </button>
                {simResult && (
                    <div className="text-xs text-slate-500 font-mono animate-fadeIn">
                        Completed {simResult.total.toLocaleString()} trials.
                    </div>
                )}
            </div>
        </div>
    );
};