import React, { useEffect, useRef, useSyncExternalStore } from 'react';
import { MathEngine } from '../MathEngine';
import { VariableEntity, StringVariableEntity } from '../types';

// Use a type assertion for the global Chart object
const Chart = (window as any).Chart;

interface StatsStageProps {
    engine: MathEngine;
}

// Helper to calculate the estimated mean for the histogram
const calculateEstimatedMean = (entities: VariableEntity[]): number => {
    const midpoints = [5, 15, 25, 35, 45];
    const frequencies = entities.map(v => v.value);
    
    const totalFrequency = frequencies.reduce((sum, f) => sum + f, 0);
    if (totalFrequency === 0) return 0;

    const sumFx = frequencies.reduce((sum, f, i) => sum + f * midpoints[i], 0);
    return sumFx / totalFrequency;
};

// Custom plugin to draw a vertical line for the mean
const meanLinePlugin = {
    id: 'meanLine',
    afterDraw: (chart: any) => {
        if (!chart.options.plugins.meanLine?.display) return;
        
        const { ctx, chartArea: { top, bottom }, scales: { x } } = chart;
        const mean = chart.options.plugins.meanLine.mean;

        if (isNaN(mean) || mean === null) return;

        const xPos = x.getPixelForValue(mean);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(xPos, top);
        ctx.lineTo(xPos, bottom);
        ctx.lineWidth = 2;
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.8)'; // red-500
        ctx.setLineDash([6, 6]);
        ctx.stroke();
        
        ctx.fillStyle = 'rgba(239, 68, 68, 0.8)';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Mean', xPos, top - 5);

        ctx.restore();
    }
};


export const StatsStage: React.FC<StatsStageProps> = ({ engine }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const chartRef = useRef<any>(null); // To hold the chart instance

    // Subscribe to engine for live updates. Important to get the latest snapshot for the effect.
    const entities = useSyncExternalStore(engine.subscribe, engine.getSnapshot);

    useEffect(() => {
        if (!canvasRef.current || !Chart) return;

        const ctx = canvasRef.current.getContext('2d');
        if (!ctx) return;

        const blueprint = engine.blueprint;

        // Destroy previous chart instance if it exists
        if (chartRef.current) {
            chartRef.current.destroy();
        }
        
        let chartData: any = {};
        let chartOptions: any = {};
        let chartType: string = 'bar';
        let plugins = [];

        // Configure chart based on blueprint UID
        if (blueprint.meta.uid === 'NC07MA11') { // Dynamic Dataset Analysis
            const dataStrEntity = entities.find(e => e.id === 'data_str') as StringVariableEntity;
            const values = dataStrEntity ? dataStrEntity.value.split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n)) : [];
            
            const frequencies: { [key: number]: number } = {};
            values.forEach(val => {
                frequencies[val] = (frequencies[val] || 0) + 1;
            });

            const allKeys = Object.keys(frequencies).map(Number);
            const min = allKeys.length > 0 ? Math.min(...allKeys) : 0;
            const max = allKeys.length > 0 ? Math.max(...allKeys) : 10;
            
            const labels = Array.from({ length: (max - min) + 1 }, (_, i) => min + i);
            const data = labels.map(label => frequencies[label] || 0);
            
            chartData = {
                labels: labels,
                datasets: [{
                    label: 'Frequency',
                    data: data,
                    backgroundColor: 'rgba(59, 130, 246, 0.5)',
                    borderColor: 'rgba(59, 130, 246, 1)',
                    borderWidth: 1,
                    barPercentage: 0.8,
                    categoryPercentage: 0.8,
                }]
            };
            chartOptions = {
                scales: {
                    y: { beginAtZero: true, ticks: { stepSize: 1 } },
                    x: { grid: { display: false }, title: { display: true, text: 'Data Value'} }
                },
                plugins: {
                    legend: { display: false },
                    title: { display: true, text: 'Data Point Distribution', font: { size: 16 } }
                },
                maintainAspectRatio: false,
                responsive: true
            };

        } else if (blueprint.meta.uid === 'NC09MA13') { // Histogram (Grouped Data)
            const dataVars = entities.filter(e => e.type === 'variable' && e.id.startsWith('bin')) as VariableEntity[];
            const values = dataVars.map(v => v.value);
            const estimatedMean = calculateEstimatedMean(dataVars);
            
            chartData = {
                labels: ['0-10', '10-20', '20-30', '30-40', '40-50'],
                datasets: [{
                    label: 'Frequency',
                    data: values,
                    backgroundColor: 'rgba(29, 78, 216, 0.5)',
                    borderColor: 'rgba(29, 78, 216, 1)',
                    borderWidth: 1,
                    barPercentage: 1.0,
                    categoryPercentage: 1.0,
                }]
            };
             chartOptions = {
                scales: {
                    y: { beginAtZero: true, title: { display: true, text: 'Frequency (No. of Students)'}},
                    x: { grid: { offset: false, display: false }, title: { display: true, text: 'Marks Range'} }
                },
                plugins: {
                    legend: { display: false },
                    title: { display: true, text: 'Frequency Distribution Histogram', font: {size: 16} },
                    meanLine: { // Custom plugin options
                        display: true,
                        mean: estimatedMean
                    }
                },
                maintainAspectRatio: false,
                responsive: true
            };
            plugins.push(meanLinePlugin);
        }


        // Create new chart instance
        chartRef.current = new Chart(ctx, {
            type: chartType,
            data: chartData,
            options: chartOptions,
            plugins: plugins
        });

        // Cleanup function
        return () => {
            if (chartRef.current) {
                chartRef.current.destroy();
            }
        };
    }, [engine, entities]); // Rerun effect when engine or its snapshot changes

    return (
        <div className="w-full h-full bg-slate-50 rounded-lg p-4 border border-slate-200">
            <canvas ref={canvasRef}></canvas>
        </div>
    );
};