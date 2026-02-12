
import React, { useEffect, useMemo, useSyncExternalStore } from 'react';
import { MathEngine } from '../MathEngine';
import { VariableEntity, StringVariableEntity } from '../types';

// --- DATA STRUCTURE & LOGIC ---

type TreeNode = {
    value: number;
    children: [TreeNode, TreeNode] | null;
    isPrime: boolean;
    id: string;
};

// Memoized helper to find the smallest prime factor of a number
const findSmallestFactor = (n: number): number | null => {
    if (n < 2 || !Number.isInteger(n)) return null;
    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) return i;
    }
    return null; // It's prime
};

// Recursively builds a tree structure for factorization
const generateFactorTree = (num: number): TreeNode | null => {
    // Input validation
    if (num < 2 || !Number.isInteger(num) || num > 1000000) return null;

    const smallestFactor = findSmallestFactor(num);

    if (smallestFactor === null) {
        return { value: num, children: null, isPrime: true, id: `${num}` };
    }

    const otherFactor = num / smallestFactor;

    return {
        value: num,
        children: [
            generateFactorTree(smallestFactor)!,
            generateFactorTree(otherFactor)!
        ],
        isPrime: false,
        id: `${num}-${smallestFactor}-${otherFactor}`
    };
};

// Calculates prime factors and their exponents
const getPrimeFactorization = (num: number): Map<number, number> => {
    const factors = new Map<number, number>();
    if (num < 2 || !Number.isInteger(num) || num > 1000000) return factors;
    
    let n = Math.floor(num);
    let divisor = 2;

    while (n >= 2 && divisor * divisor <= n) {
        if (n % divisor === 0) {
            factors.set(divisor, (factors.get(divisor) || 0) + 1);
            n = n / divisor;
        } else {
            divisor++;
        }
    }
    if (n > 1) { // Remainder is a prime
        factors.set(n, (factors.get(n) || 0) + 1);
    }
    return factors;
};

// --- REACT COMPONENTS ---

// Recursively renders a node and its children
const FactorNode: React.FC<{ node: TreeNode }> = ({ node }) => {
    const { value, children, isPrime } = node;
    const isLeaf = isPrime;

    return (
        <div className="flex flex-col items-center space-y-2 relative animate-fadeIn" style={{ animationDelay: `${Math.log(value) * 50}ms`}}>
            <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg shadow-md border-2
                ${isLeaf ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-white text-slate-800 border-slate-300'}`}>
                {value}
            </div>

            {children && (
                <div className="flex justify-center pt-6 relative" style={{ gap: Math.max(1, 8 / Math.log10(value)) + 'rem'}}>
                    {/* Connecting lines */}
                    <svg className="absolute top-0 left-0 w-full h-8" preserveAspectRatio="none">
                        <line x1="25%" y1="100%" x2="50%" y2="0" stroke="#cbd5e1" strokeWidth="2" />
                        <line x1="75%" y1="100%" x2="50%" y2="0" stroke="#cbd5e1" strokeWidth="2" />
                    </svg>
                    
                    <FactorNode node={children[0]} />
                    <FactorNode node={children[1]} />
                </div>
            )}
        </div>
    );
};


// Main stage component
export const PrimeFactorStage: React.FC<{ engine: MathEngine }> = ({ engine }) => {
    // Subscribe to engine for live updates
    useSyncExternalStore(engine.subscribe, engine.getSnapshot);
    const numToFactor = Math.floor((engine.getEntity('num_input') as VariableEntity)?.value || 0);

    const factorTree = useMemo(() => generateFactorTree(numToFactor), [numToFactor]);
    const factorMap = useMemo(() => getPrimeFactorization(numToFactor), [numToFactor]);

    const resultString = useMemo(() => {
        return Array.from(factorMap.entries())
        .sort((a,b) => a[0] - b[0])
        .map(([base, exp]) => exp > 1 ? `${base} ^ ${exp}` : `${base}`)
        .join(' × ');
    }, [factorMap]);
    
    // Push the formatted result string back to the engine, only if it has changed.
    useEffect(() => {
        const resultVar = engine.getEntity('result_str') as StringVariableEntity;
        const newResult = resultString || 'N/A';
        if (resultVar && resultVar.value !== newResult) {
            engine.updateStringVariable('result_str', newResult, 'set');
        }
    }, [resultString, engine]);
    
    return (
        <div className="w-full h-full bg-slate-50 rounded-lg p-4 border border-slate-200 overflow-auto flex items-center justify-center">
            <div className="py-8">
                 {factorTree ? (
                    <FactorNode node={factorTree} />
                ) : (
                    <div className="text-center text-slate-500">
                        <h3 className="text-lg font-bold">Invalid Input</h3>
                        <p>Please enter an integer between 2 and 1,000,000.</p>
                    </div>
                )}
            </div>
        </div>
    );
};