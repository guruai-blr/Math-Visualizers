import React from 'react';
import { MathEngine } from '../MathEngine';
import { Widget } from '../types';
import { TextWidget } from './widgets/TextWidget';
import { TextInputWidget } from './widgets/TextInputWidget';
import { SliderWidget } from './widgets/SliderWidget';
import { InputWidget } from './widgets/InputWidget';
import { MetricWidget } from './widgets/MetricWidget';
import { OperatorPadWidget } from './widgets/OperatorPadWidget';
import { ButtonGroupWidget } from './widgets/ButtonGroupWidget';
import { SeparatorWidget } from './widgets/SeparatorWidget';
import { BodmasStepsWidget } from './widgets/BodmasStepsWidget';
import { SolveButtonWidget } from './widgets/SolveButtonWidget';

interface WidgetRendererProps {
    widget: Widget;
    engine: MathEngine;
}

export const WidgetRenderer: React.FC<WidgetRendererProps> = ({ widget, engine }) => {
    switch (widget.type) {
        case 'text':
            return <TextWidget content={widget.content} style={widget.style} condition={widget.condition} engine={engine} />;

        case 'text_input':
            return <TextInputWidget id={widget.id} label={widget.label} targetParam={widget.targetParam} engine={engine} />;

        case 'operator_pad':
            return <OperatorPadWidget targetParam={widget.targetParam} engine={engine} />;

        case 'button_group':
            return <ButtonGroupWidget targetParam={widget.targetParam} options={widget.options} engine={engine} />;

        case 'slider':
            return <SliderWidget label={widget.label} min={widget.min} max={widget.max} step={widget.step} targetParam={widget.targetParam} engine={engine} />;

        case 'input':
            return <InputWidget label={widget.label} targetParam={widget.targetParam} engine={engine} />;

        case 'metric':
            return <MetricWidget label={widget.label} expression={widget.expression} condition={widget.condition} engine={engine} />;

        case 'separator':
            return <SeparatorWidget />;

        case 'solve_button':
            return <SolveButtonWidget label={widget.label} sourceParam={widget.sourceParam} targetParam={widget.targetParam} engine={engine} />;

        case 'bodmas_steps':
            return <BodmasStepsWidget id={widget.id} equationParam={widget.equationParam} inputXParam={widget.inputXParam} engine={engine} />;

        case 'group':
            return (
                <div className="mb-6 bg-slate-50/30 rounded-2xl p-4 border border-slate-100/50 shadow-sm">
                    {widget.label && (
                        <h4 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                            {widget.label}
                            <div className="h-px flex-grow bg-slate-100"></div>
                        </h4>
                    )}
                    <div className="space-y-1">
                        {widget.children.map((child, i) => (
                            <WidgetRenderer key={i} widget={child} engine={engine} />
                        ))}
                    </div>
                </div>
            );

        default:
            return null;
    }
};