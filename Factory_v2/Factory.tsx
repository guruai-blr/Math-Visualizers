import React, { useMemo } from 'react';
import { MathEngine } from './MathEngine';
import { Stage } from './components/Stage';
import { Panel } from './components/Panel';
import { v2Curriculum } from './content';
import { Stage3D } from './components/Stage3D';
import { StatsStage } from './components/StatsStage';
import { EquationStage } from './components/EquationStage';
import { PrimeFactorStage } from './components/PrimeFactorStage';
import { FunctionPlotStage } from './components/FunctionPlotStage';
import { StudioStage } from './components/StudioStage';
import { ProbabilityStage } from './components/ProbabilityStage';
import { FractionWallStage } from './components/FractionWallStage';
import { NumberLineStage } from './components/NumberLineStage';
import { BODMASStage } from './components/BODMASStage';
import { SectorStage } from './components/SectorStage';
import { SieveStage } from './components/SieveStage';
import { PatternStage } from './components/PatternStage';
import { NetStage } from './components/NetStage';
import { DotGridStage } from './components/DotGridStage';
import { QuadrilateralStage } from './components/QuadrilateralStage';

interface FactoryProps {
    uid: string;
}

export const Factory: React.FC<FactoryProps> = ({ uid }) => {
    const blueprint = v2Curriculum[uid];
    const engine = useMemo(() => {
        if (!blueprint) return null;
        return new MathEngine(blueprint);
    }, [blueprint]);

    if (!engine || !blueprint) return <div className="p-4 text-rose-500 font-bold">Interactive Module Missing</div>;
    
    const panelWidgets = blueprint.widgets.filter(w => w.id !== 'grp_output');

    const renderStage = () => {
        switch (blueprint.meta.renderer) {
            case '3d': return <Stage3D engine={engine} />;
            case 'stats': return <StatsStage engine={engine} />;
            case 'equation': return <EquationStage engine={engine} />;
            case 'prime': return <PrimeFactorStage engine={engine} />;
            case 'function_plot': return <FunctionPlotStage engine={engine} />;
            case 'studio': return <StudioStage engine={engine} />;
            case 'number_line': return <NumberLineStage engine={engine} />;
            case 'bodmas': return <BODMASStage engine={engine} />;
            case 'sector': return <SectorStage engine={engine} />;
            case 'sieve': return <SieveStage engine={engine} />;
            case 'pattern': return <PatternStage engine={engine} />;
            case 'net': return <NetStage engine={engine} />;
            case 'dot_grid': return <DotGridStage engine={engine} />;
            case 'quadrilateral': return <QuadrilateralStage engine={engine} />;
            case 'fraction_wall': return <FractionWallStage engine={engine} />;
            default: return <Stage engine={engine} />;
        }
    };

    return (
        <div className="factory-container bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-slate-200 h-auto md:h-[650px]">
            <div className="factory-stage-wrapper relative w-full md:w-2/3 min-h-[350px] md:h-full bg-slate-50/50">
                {renderStage()}
            </div>
            <div className="factory-panel-wrapper w-full md:w-1/3 border-t md:border-t-0 md:border-l border-slate-200 flex flex-col min-h-0">
                <Panel engine={engine} widgets={panelWidgets} />
            </div>
        </div>
    );
};