import React from 'react';

export const SeparatorWidget: React.FC = () => {
    return <div className="my-6 border-t border-slate-100 relative">
        <div className="absolute left-1/2 -translate-x-1/2 -top-1.5 w-3 h-3 bg-slate-50 border-t border-l border-slate-100 rotate-45"></div>
    </div>;
};