# Leibniz Factory V2 - The Tech Wizard Directive

## 🔮 The Vision
Mathematics is not a collection of symbols; it is a landscape of relationships. The Leibniz Factory is designed to be the ultimate lens through which these relationships become visible, tangible, and intuitive. We don't just solve math; we **experience** it.

## 📜 The Stability Directive (STRICT)
**DO NOT MAKE CHANGES TO A SHARED COMPONENT WHICH WOULD AFFECT ITS USE OR ABILITY IN ANY WAY TO ANOTHER VISUALIZER.** 

This project aims to maintain hundreds of unique interactives. To ensure long-term stability:
1.  **Non-Destructive Scaling**: If a specific interactive requires a change to a shared widget (e.g. `MetricWidget`), create a specialized version (e.g. `MetricWidgetV2`) or use conditional properties rather than altering the base behavior.
2.  **Mathematical Purity**: Every pixel is an output of the `MathEngine`. No "faked" animations. If a line curves, it follows a function. 
3.  **Contextual Narrative**: Symbols are meaningless without context. Every interactive must bridge the gap between abstract equations and visual reality. 
4.  **NCERT Alignment**: We map every interactive directly to the NCERT syllabus logic.
5.  **Versatile Visualizers**: Favor building complex, versatile visualizers that cover multiple related ideas over creating many "dumb," simple interactives for individual small concepts. One visualizer should allow a student to explore the boundary cases of a whole conceptual family (e.g., morphing through all types of quadrilaterals).
6.  **Pedagogical UI**: Non-pedagogical information, such as Chapter UIDs, internal database keys, or checkmarks, **must never** be shown in the client-facing UI. The UI must be clean, distraction-free, and focused solely on the mathematical concept.
7.  **Clear Naming Conventions**: All user-facing labels, titles, and descriptions must use clear, simple, and pedagogically sound language. Avoid internal jargon like "skew" when a more descriptive term like "angle" can be used.
8.  **No "Bullshit" Visualizers**: Strictly forbid the addition of non-functional, faked, or purely decorative visualizers that lack clear pedagogical value. For example, "melting solids" animations that do not mathematically demonstrate conservation laws or geometric derivations are prohibited. Every interactive must be a functional tool for exploration or a clear derivation of a concept.