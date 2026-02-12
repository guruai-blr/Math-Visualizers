# MathEngine Core Logic

The `MathEngine` is the heart of every interactive in the Leibniz Factory. This document details its primary functions: state management, reactivity, and expression evaluation.

---

## 1. State Management & Initialization

When a `Factory` component mounts, it creates a new instance of the `MathEngine`, passing it the blueprint for the selected interactive.

-   **Deep Copy:** The engine immediately creates a deep copy of all `entities` from the blueprint. This is a critical step to prevent any mutations from user interactions from affecting the original, static blueprint definitions.
-   **Entity Map:** Entities are stored in a `Map`, allowing for quick O(1) lookups by their unique `EntityID`.

---

## 2. Reactivity Model (Subscribe/Notify)

The `MathEngine` uses a simple but effective publisher-subscriber pattern to achieve reactivity.

-   **`subscribe(listener)`:** UI components (like the `Stage` or a `SliderWidget`) pass a callback function to the engine. This listener is stored in a `Set`. The `subscribe` method returns an `unsubscribe` function for cleanup.
-   **`notify()`:** Whenever the internal state is changed (e.g., via `updateVariable()` or `movePoint()`), the `notify` method is called. It iterates through all registered listeners and invokes them, triggering a re-render in the subscribing React components.
-   **Snapshot Caching:** To optimize performance, the engine caches a snapshot of its entities. This cache is invalidated by `notify()` and regenerated on the next `getSnapshot()` call, ensuring that components always receive the latest state without redundant computations.

---

## 3. Expression Evaluation Engine (`evaluate()`)

The `evaluate()` method is the most complex and powerful part of the engine. It provides a secure, sandboxed environment to execute mathematical and logical expressions defined as strings within a blueprint.

### Scope Preparation

For each evaluation, a `scope` object is dynamically constructed. This scope includes:

1.  **Mathematical Constants:** `PI`, `E`.
2.  **Standard Math Functions:** `sin`, `cos`, `sqrt`, `pow`, etc.
3.  **Custom Helper Functions:**
    -   `distance(p1, p2)`: Calculates the Euclidean distance between two points.
    -   `angle(A, B, C)`: Calculates the angle at vertex B of a triangle.
    -   `mean()`, `median()`, `mode()`, etc.: Statistical functions that can handle comma-separated strings of numbers.
4.  **All Current Entity States:** All variables (`x: 5`), points (`A: {x: 100, y: 150}`), and string variables (`data: {value: '1,2,3'}`) are injected into the scope, allowing expressions to reference the live state of the interactive.

### Secure Execution

-   **Function Constructor:** To prevent security risks associated with `eval()`, the engine uses the `new Function(...)` constructor. This creates a function within a closed scope, preventing it from accessing global variables or sensitive browser APIs.
-   **Expression Sanitization:** It performs minor sanitization, such as converting the user-friendly `^` power operator to JavaScript's `**`.

This evaluation engine is what enables the dynamic, interconnected nature of the interactives, where the position of a computed point, the text in a label, or the visibility of a widget can all be driven by the state of other elements on the canvas.
