# Leibniz Factory V2 - Architectural DNA

This document outlines the core architectural principles and components that form the foundation of the Leibniz Factory platform. The design emphasizes modularity, scalability, and pedagogical flexibility.

---

## 1. Core Philosophy: Blueprints & The Factory

The central metaphor is that of a "factory" that manufactures interactive experiences based on "blueprints."

-   **Blueprints (`/content/*.ts`):** These are declarative, JSON-like objects that define every aspect of a single interactive module. A blueprint specifies the mathematical `entities` (points, variables, functions), the `widgets` for the control panel, and the overall `layout` and `renderer` to be used.
-   **The Factory (`Factory.tsx`):** This is the master component that reads a given blueprint `uid`, instantiates the `MathEngine` with the blueprint's entities, and assembles the correct `Stage` (renderer) and `Panel` (controls).

This separation of data (blueprints) from logic (engine/renderers) allows for rapid development of new interactives without modifying the core application code.

---

## 2. The Central Nervous System: `MathEngine.ts`

The `MathEngine` is the state management and calculation powerhouse of the platform. For each interactive, a dedicated instance of the engine is created.

-   **State Management:** It holds the canonical state of all `entities` defined in the blueprint.
-   **Reactivity:** It implements a subscriber pattern. Components (like the Stage and Widgets) subscribe to the engine and are re-rendered whenever the state changes (e.g., a user drags a point or moves a slider).
-   **Evaluation Engine:** It contains a sandboxed expression evaluator that can parse and compute mathematical and logical expressions defined in the blueprints. This powers computed points, dynamic text labels, and conditional visibility for widgets.

---

## 3. Specialized Renderers: The "Stages"

Instead of a one-size-fits-all approach, the Factory uses a suite of specialized rendering components called "Stages," each designed for a specific mathematical domain.

-   **`Stage.tsx` (2D Geometry):** The default renderer. It uses SVG to draw and manage interactive geometric shapes, points, lines, and functions.
-   **`Stage3D.tsx` (Solid Geometry):** Uses `three.js` to render and animate 3D shapes like cylinders, spheres, and cones.
-   **`StatsStage.tsx` (Data & Statistics):** Uses `Chart.js` to create histograms and other statistical charts.
-   **`EquationStage.tsx` (Symbolic Algebra):** Renders beautifully formatted, step-by-step algebraic solutions rather than geometric objects.
-   **`ProbabilityStage.tsx` (Simulations):** A dedicated environment for running and visualizing probability experiments.
-   **`FractionWallStage.tsx` (Fractions):** An interactive HTML-based renderer for exploring fraction equivalence.

This modular approach ensures that each interactive uses the best possible tool for visualization and interaction, leading to a richer and more effective learning experience.
