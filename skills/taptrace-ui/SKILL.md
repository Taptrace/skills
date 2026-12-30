---
name: taptrace-ui
description: Unslop a working app, dashboard or user journey. Implement a visual and interaction cleanup in source, preserve product logic, and prove the result with a before-and-after review. Use for generic AI-looking UI, competing cards, muddy hierarchy, and confusing multi-step flows.
---

# Taptrace UI

When asked to clean up or unslop a UI, edit the actual components. If asked only for feedback, stop at a ranked critique. Work within the requested surface. Keep existing product behaviour, data contracts, permissions and platform conventions.

## Find the moment that matters

State the question this screen should answer, the next action, and one thing the user must keep. Follow a task across at least one transition when available. Start with realistic content in the running product. Capture the initial screen, the decision and the result at the same widths you will use later. If given only a screenshot, distinguish visible issues from guesses about behaviour.

For web, evaluate scripts/inspect.js as an expression in an already rendered browser page if available. It returns local evidence about layout and controls. Resolve the selectors visually. A nested surface may be a necessary dialog. A clipped illustration may be intentional. The helper does not edit code or observe users. For native, inspect real device or simulator views where available.

## Choose a design direction before editing

Find the strongest existing element worth keeping. Pick a visual anchor that belongs to the task. An analysis tool can use a continuous annotated chart. An inbox can use a readable message and a quiet queue. A creative tool can let the artwork fill the stage. Preserve one distinctive detail, such as a meaningful transition, the brand type or a useful selection marker. Avoid imposing the same palette or radius on every app.

Write a short private implementation checklist in terms of visible results. For instance, “One comparison replaces four tiles. Selecting a step updates the chart and its explanation. The device filter survives undo.” Prioritize the highest-impact fix even if a dozen small smells are easier to count.

## Change the source

1. **Simplify structure.** Inventory the facts and controls that compete on first load. If a number appears in a tile, chart, badge and explanatory paragraph, decide which representation helps the task. Remove redundant markup. Keep context, denominators, units and accessible equivalents. Move useful secondary detail behind a labelled disclosure. Keep frequent actions in reach.
2. **Give the page a spine.** Align headings, labels, fields and actions to a few shared edges. Establish hierarchy through type, spacing, column width and weight. Try removing a surface before styling it. Replace nested cards, gratuitous gradients, coloured leading stripes, repeated icon tiles and heavy shadows when they do no useful work. Retain focus rings, handles, diagrams and meaningful status cues. Compare the result in grayscale.
3. **Make the next action legible.** Use verbs tied to consequences. Preserve the active object and scope. If someone acts on the phone slice of a chart, the saved review item should name the step and device. An empty queue needs a sensible next action. An unsuccessful search should preserve the query and scope. Never silently accept a guessed match.
4. **Give motion a job.** Animate the thing that changed from its previous position. Keep text sharp, controls stationary under the pointer and feedback close to the action. Prefer scoped transitions over a page-wide entrance. Check interruption, cancellation and reduced motion. Leave unrelated components alone.
5. **Design the narrow layout independently.** Preserve reading order before reducing text size. Collapse secondary tools ahead of essential information. Make actions work without hover. Keep a selected item and its effect close enough to understand together. Reuse shared primitives when a second screen has the same problem.

## Check the whole journey

Exercise the original task and one plausible wrong turn. Try long content, a repeated action, empty and error states where relevant. Check keyboard navigation, visible focus, touch, theme contrast and horizontal overflow. Compare mobile at 320 and 390 CSS pixels with desktop. For changes to native UI, report whether a native build ran.

Verify the underlying value and any state that had to survive. On a funnel, distinguish a missed first tap from an abandoned session. Keep sample data labelled. Compare matched before and after frames. If the cleaner interface hides a critical option or makes recovery harder, revise it. Never optimize solely for the scanner.

Return the change, how to try it, evidence and any unverified states. A screenshot comparison does not establish a conversion lift. Do not publish, spend, or change live data as part of this skill.
