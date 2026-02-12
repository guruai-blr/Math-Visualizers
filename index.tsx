// --- DEVELOPER NOTE ---
// This is a core architectural file for the Leibniz Factory.
// To maintain stability and prevent breaking existing interactives,
// avoid making direct modifications that could alter behavior for all modules.
// Instead, prefer creating new, specialized components or extending functionality
// in a backward-compatible manner.

import React from 'react';
import ReactDOM from 'react-dom/client';
import { Showroom } from './Showroom.tsx';

// --- MAIN APP COMPONENT ---
const App = () => {
    return <Showroom />;
};

// --- RENDER THE APP ---
const rootElement = document.getElementById('root');
if (rootElement) {
    const root = ReactDOM.createRoot(rootElement);
    root.render(<App />);
}
