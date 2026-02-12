import React, { useMemo, useState } from 'react';
import { Factory as FactoryV2 } from './Factory_v2/Factory';
import { v2Curriculum } from './Factory_v2/content';
import { LogoIcon } from './Factory_v2/components/Icons'; 

const grades = Array.from(new Set(Object.values(v2Curriculum).map(b => b.meta.grade))).sort((a, b) => {
    if (a === 'General') return -1;
    if (b === 'General') return 1;
    return parseInt(a) - parseInt(b);
});
const gradeOptions = grades.map(g => ({ value: g, label: g === 'General' ? 'Concepts' : `Grade ${g}` }));

export const Showroom = () => {
    const [selectedGrade, setSelectedGrade] = useState(grades[0] || 'General');
    
    const blueprints = useMemo(() => {
        return Object.values(v2Curriculum)
            .filter(b => b.meta.grade === selectedGrade)
            .sort((a, b) => a.meta.chapter.localeCompare(b.meta.chapter));
    }, [selectedGrade]);

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <header className="bg-white border-b border-slate-200 min-h-[4rem] md:h-16 flex flex-col md:flex-row items-center justify-between px-4 py-2 md:py-0 sticky top-0 z-50">
                <div className="flex items-center gap-3 w-full md:w-auto mb-2 md:mb-0">
                    <LogoIcon className="h-7 w-7 md:h-8 md:w-8 text-indigo-600" />
                    <h1 className="text-lg md:text-xl font-bold text-slate-900 truncate">Maths Explorer</h1>
                </div>
                <nav className="flex gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 no-scrollbar" role="tablist">
                    {gradeOptions.map(opt => (
                        <button
                            key={opt.value}
                            role="tab"
                            aria-selected={selectedGrade === opt.value}
                            onClick={() => setSelectedGrade(opt.value)}
                            className={`whitespace-nowrap px-4 py-2 rounded-full text-xs md:text-sm font-bold transition-all ${
                                selectedGrade === opt.value 
                                ? 'bg-indigo-600 text-white shadow-lg' 
                                : 'bg-slate-100 text-slate-500 hover:bg-slate-200 active:scale-95'
                            }`}
                        >
                            {opt.label}
                        </button>
                    ))}
                </nav>
            </header>
            
            <main className="p-4 md:p-8 max-w-7xl mx-auto space-y-12 md:space-y-24 w-full">
                {blueprints.length === 0 ? (
                    <div className="text-center py-20 text-slate-400 italic">No interactives found for this grade.</div>
                ) : (
                    blueprints.map(bp => (
                        <section key={bp.meta.uid} className="animate-fadeIn scroll-mt-20">
                            <div className="mb-4 md:mb-6">
                                <div className="flex items-center gap-3 mb-1">
                                    <h2 className="text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2">
                                        {bp.meta.title}
                                    </h2>
                                </div>
                                <p className="text-sm md:text-base text-slate-500 max-w-3xl leading-relaxed">
                                    {bp.meta.description}
                                </p>
                            </div>
                            <FactoryV2 uid={bp.meta.uid} />
                        </section>
                    ))
                )}
            </main>
            
            <footer className="py-8 text-center text-slate-300 text-[10px] font-mono tracking-widest uppercase">
                Leibniz Factory &copy; 2024
            </footer>
        </div>
    );
};