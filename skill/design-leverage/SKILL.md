---
name: design-leverage
description: Use alongside frontend when a new interface looks interchangeable, a workflow is split across controls, or a product needs its own interaction language. Derive form from the user's decision, compare real works, and revise from observed gaps.
---

# Design Leverage

This is not another style guide. `frontend` owns styling and implementation, and `visual-qa` owns rendered surface verification. This skill addresses one narrow question that often falls between them: **which interactive object can carry information the user already provided into the next step, eliminating repeated identification, navigation, or input?**

**Feel the work before picking components.** When inspecting a reference, mentally mask the brand: where does the eye land first? What gives the user confidence to act, pause to compare, or know they can move on? Write that observation as: "In [situation], the user needs [X], so [Y] must take this shape or position." Then test a viable opposite metaphor—for example, "inspection like stamping" versus "inspection like writing a letter." Borrow how each treats time and commitment, not two sets of surface styling. Consult [specimens](references/specimens.md) as needed.

**Map the eliminated work.** Write the old path as `Place -> Object -> Action -> Visible result`, then write the new path in the same form. Circle every piece of information the user previously had to re-select, re-type, cross-check, or hold in memory, and explain how the new design preserves it. If the only gain is one fewer button, that is tidying, not leverage. Walk a counterexample: wrong object selected, interrupted and resumed mid-task, or operating without a pointer device. Use [patterns and split criteria](references/patterns.md) to decide what to keep, merge, or separate.

**State scope before the tap; leave evidence after.** "What I am looking at" is not the same as "what this action will change." Whenever those differ, place the affected scope and consequence directly at the commit control. When narrowing the viewport, keep decision-changing numbers visible first and move legends or secondary explanations later. Only when target and scope match, the outcome is unambiguous, and the action is reversible in place should selection itself commit: replace the control in place with a verifiable receipt, and do not auto-advance to the next item. Never drop a necessary confirmation just to merge controls, and never sink all context to the bottom of the screen just to stay near the thumb.

**Collide with an adjacent product.** Compare the axes that actually shape behavior in the [fingerprint matrix](references/fingerprint.md). If stripping away colors, copy, and logos still leaves the same row of cards opening the same sidebar, change the spatial relationship or operating rhythm before changing border radius. Do not alter familiar keyboard, back-navigation, error, or focus conventions merely to look different.

**Let real artifacts refute the rules.** Apply the same task question to external benchmarks, existing product surfaces, and your own first draft; preserve what the existing work already does well. Operate the live interface—never treat a marketing animation as a tested product. Identify a concrete state where evidence is hidden, a value must be memorized, or an extra step remains; revise one rule, rebuild that state, and walk it from the same starting point. Report what improved, what was traded off, and what remains untested. Routine small fixes need no separate report and introduce no extra approval gate.
