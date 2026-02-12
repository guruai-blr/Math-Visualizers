// --- DEVELOPER NOTE ---
// This is a core architectural file for the Leibniz Factory.
// To maintain stability and prevent breaking existing interactives,
// avoid making direct modifications.
import { V2Blueprint, Entity, EntityID, PointEntity, VariableEntity, ComputedPointEntity, TextEntity, StringVariableEntity, Constraint } from './types';

type Listener = () => void;

export class MathEngine {
    blueprint: V2Blueprint;
    private entities: Map<EntityID, Entity>;
    private listeners: Set<Listener>;
    private cachedSnapshot: Entity[] | null = null;
    public readonly SCALE = 50; // 1 unit = 50px

    constructor(blueprint: V2Blueprint) {
        this.blueprint = blueprint;
        this.entities = new Map();
        this.listeners = new Set();
        this.initialize();
    }

    private initialize() {
        this.blueprint.entities.forEach(e => {
            this.entities.set(e.id, JSON.parse(JSON.stringify(e)));
        });
        this.recalculate();
    }

    subscribe = (listener: Listener) => {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    };

    getSnapshot = () => {
        if (!this.cachedSnapshot) {
            this.cachedSnapshot = Array.from(this.entities.values());
        }
        return this.cachedSnapshot;
    };

    getEntity(id: EntityID): Entity | undefined {
        return this.entities.get(id);
    }

    updateVariable(id: EntityID, value: number) {
        const entity = this.entities.get(id);
        if (entity && entity.type === 'variable') {
            entity.value = value;
            this.recalculate();
            this.notify();
        }
    }

    updateStringVariable(id: EntityID, value: string, operation: 'set' | 'append' | 'backspace' = 'set') {
        const entity = this.entities.get(id);
        if (entity && entity.type === 'string_variable') {
            if (operation === 'set') entity.value = value;
            else if (operation === 'append') entity.value += value;
            else if (operation === 'backspace') entity.value = entity.value.slice(0, -1);
            this.recalculate();
            this.notify();
        }
    }

    movePoint(id: EntityID, x: number, y: number) {
        const entity = this.entities.get(id);
        if (entity && entity.type === 'point' && entity.behavior !== 'static') {
            let newX = x;
            let newY = y;
            
            // Apply grid snapping if requested
            if (entity.gridSnap) {
                newX = Math.round(newX / entity.gridSnap) * entity.gridSnap;
                newY = Math.round(newY / entity.gridSnap) * entity.gridSnap;
            }

            if (entity.constraint) {
                const c = entity.constraint;
                if (c.type === 'horizontal') newY = c.y;
                else if (c.type === 'vertical') newX = c.x;
                else if (c.type === 'on_circle') {
                    const center = this.entities.get(c.centerId) as PointEntity;
                    if (center) {
                        const dx = newX - center.x;
                        const dy = newY - center.y;
                        const angle = Math.atan2(dy, dx);
                        newX = center.x + c.radius * Math.cos(angle);
                        newY = center.y + c.radius * Math.sin(angle);
                    }
                }
            }
            entity.x = newX;
            entity.y = newY;
            this.recalculate();
            this.notify();
        }
    }

    private recalculate() {
        this.entities.forEach(entity => {
            if (entity.type === 'computed_point') {
                try {
                    const xVal = Number(this.evaluate(entity.xExpression));
                    const yVal = Number(this.evaluate(entity.yExpression));
                    entity.x = isFinite(xVal) ? xVal : 0;
                    entity.y = isFinite(yVal) ? yVal : 0;
                } catch (e) { entity.x = 0; entity.y = 0; }
            }
        });
    }

    private notify() {
        this.cachedSnapshot = null;
        this.listeners.forEach(l => l());
    }

    evaluateCondition(condition: string): boolean {
        if (!condition) return true;
        try {
            const result = this.evaluate(condition);
            return !!result;
        } catch (e) {
            return false;
        }
    }

    evaluate(expression: string): any {
        if (!expression) return '';
        if (typeof expression === 'number') return expression;

        // If the expression is just a quoted string, return the inner content
        if (expression.startsWith("'") && expression.endsWith("'")) {
            return expression.slice(1, -1);
        }

        const scope: Record<string, any> = {
            PI: Math.PI, E: Math.E,
            sin: (v: number) => Math.sin(v),
            cos: (v: number) => Math.cos(v),
            abs: (v: number) => Math.abs(v),
            round: (v: number) => Math.round(v * 100) / 100,
            sqrt: (v: number) => Math.sqrt(v),
            pow: (b: number, e: number) => Math.pow(b, e),
            atan2: (y: number, x: number) => Math.atan2(y, x),
            dist: (p1: any, p2: any) => Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2)),
            angle: (A: any, B: any, C: any) => {
                const BA = { x: A.x - B.x, y: A.y - B.y };
                const BC = { x: C.x - B.x, y: C.y - B.y };
                const angle = Math.acos((BA.x * BC.x + BA.y * BC.y) / (Math.sqrt(BA.x * BA.x + BA.y * BA.y) * Math.sqrt(BC.x * BC.x + BC.y * BC.y)));
                return Math.round(angle * 180 / Math.PI * 100) / 100;
            },
            max: (...args: number[]) => Math.max(...args),
            min: (...args: number[]) => Math.min(...args),
            perpX: (p1: any, p2: any, side = 1) => p1.x + (p1.y - p2.y) * side,
            perpY: (p1: any, p2: any, side = 1) => p1.y + (p2.x - p1.x) * side,
            sum: (...args: any[]) => {
                if (args.length === 1 && typeof args[0] === 'string') {
                    return args[0].split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n)).reduce((a, b) => a + b, 0);
                }
                return args.reduce((a, b) => a + (typeof b === 'number' ? b : 0), 0);
            },
            count: (val: any) => {
                if (typeof val === 'string') return val.split(',').map(s => s.trim()).filter(s => s.length > 0).length;
                return 0;
            },
            mean: (val: string) => {
                const nums = val.split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n));
                return nums.length > 0 ? nums.reduce((a, b) => a + b, 0) / nums.length : 0;
            },
            median: (val: string) => {
                const nums = val.split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n)).sort((a, b) => a - b);
                if (nums.length === 0) return 0;
                const mid = Math.floor(nums.length / 2);
                return nums.length % 2 !== 0 ? nums[mid] : (nums[mid - 1] + nums[mid]) / 2;
            },
            mode: (val: string) => {
                const nums = val.split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n));
                if (nums.length === 0) return 0;
                const counts: Record<number, number> = {};
                nums.forEach(n => counts[n] = (counts[n] || 0) + 1);
                let max = 0;
                let modes: number[] = [];
                for (const n in counts) {
                    if (counts[n] > max) { max = counts[n]; modes = [Number(n)]; }
                    else if (counts[n] === max) { modes.push(Number(n)); }
                }
                return modes[0];
            },
            range: (val: string) => {
                const nums = val.split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n));
                if (nums.length === 0) return 0;
                return Math.max(...nums) - Math.min(...nums);
            }
        };

        this.entities.forEach(e => {
            if (e.type === 'variable') scope[e.id] = e.value;
            else if (e.type === 'string_variable') scope[e.id] = { value: e.value };
            else if ('x' in e && 'y' in e) scope[e.id] = { x: e.x, y: e.y };
        });

        try {
            const safeExpr = expression.replace(/\^/g, '**');
            const keys = Object.keys(scope);
            const values = Object.values(scope);
            const func = new Function(...keys, `return ${safeExpr}`);
            const result = func(...values);
            return (typeof result === 'number' && isNaN(result)) ? 0 : result;
        } catch (e) { 
            // If it's not valid JS, it might just be a static string that was missing quotes
            return expression; 
        }
    }

    getFunctionPath(expression: string, width: number, height: number): string {
        const scaleX = (px: number) => (px - width/2) / this.SCALE;
        const scaleY = (y: number) => height/2 - (y * this.SCALE);
        let path = "";
        let isDrawing = false;
        const safeExpr = expression.replace(/\^/g, '**');
        
        for (let px = 0; px <= width; px += 2) {
            const x = scaleX(px);
            const y = this.evaluate(safeExpr.replace(/x/g, `(${x})`));
            if (typeof y !== 'number' || isNaN(y) || !isFinite(y)) { isDrawing = false; continue; }
            const py = scaleY(y);
            if (!isDrawing) { path += `M ${px} ${py}`; isDrawing = true; }
            else path += ` L ${px} ${py}`;
        }
        return path;
    }
}