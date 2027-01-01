---
name: taptrace-ui
description: Unslop a working app, dashboard or user journey. Implement a visual and interaction cleanup in source, preserve product logic, and prove the result with a before-and-after review. Use for generic AI-looking UI, competing cards, muddy hierarchy, and confusing multi-step flows.
---

# Taptrace UI

When asked to clean up or unslop a UI, edit the actual components. If asked only for feedback, stop at a ranked critique. Work within the requested surface. Keep existing product behaviour, data contracts, permissions and platform conventions.

## Find the moment that matters

State the question this screen should answer, the next action, and one thing the user must keep. Follow a task across at least one transition when available. Start with realistic content in the running product. Capture the initial screen, the decision and the result at the same widths you will use later. If given only a screenshot, distinguish visible issues from guesses about behaviour.

For a data question, write the answer as one plain sentence. Include the denominator when it affects interpretation. "31 of 80 deliveries left the depot after noon." On a work queue it is what is waiting and for how long. On a form it is what the person is about to do. Use this sentence to guide the layout. A well-labelled action or chart may already say enough.

For web, evaluate scripts/inspect.js as an expression in an already rendered browser page if available. It returns local evidence about layout and controls. Resolve the selectors visually. A nested surface may be a necessary dialog. A clipped illustration may be intentional. The helper does not edit code or observe users. For native, inspect real device or simulator views where available.

## Choose a design direction before editing

Find the strongest existing element worth keeping. Pick a visual anchor that belongs to the task. An analysis tool can use a continuous annotated chart. An inbox can use a readable message and a quiet queue. A creative tool can let the artwork fill the stage. Preserve one distinctive detail, such as a meaningful transition, the brand type or a useful selection marker. Avoid imposing the same palette or radius on every app.

Write a short private implementation checklist in terms of visible results. For instance, “One comparison replaces four tiles. Selecting a step updates the chart and its explanation. The device filter survives undo.” Prioritize the highest-impact fix even if a dozen small smells are easier to count.

## Change the source

1. **Lead with the answer.** Give the finding visual priority. On a working surface, keep the selected object and its main action together. Build it from live state, so it changes with every filter and selection and still reads well at zero and at one. A total such as "71% on time" is context, so set it smaller. When no single finding exists, lead with the item that needs action.
2. **Simplify structure.** Inventory the facts and controls that compete on first load. If a number appears in a tile, chart, badge and explanatory paragraph, decide which representation helps the task. Remove redundant markup. Keep context, denominators, units and accessible equivalents. Move useful secondary detail behind a labelled disclosure. Keep frequent actions in reach.
3. **Say each number once.** List every number visible on first load and the fact it states. Keep a fact in the one place where it helps most. Give a chart one measure per mark. Percentages, counts and gaps for the same step do not all belong on first view. Show a difference in words, "12 points below the plan", before a row of minus signs.
4. **Merge twin controls.** For each control, note the state it leaves behind. If two leave the same state from every starting point, keep one. Give the main action a filled button and let the others be quieter. An icon earns its place when it replaces a label or tells similar items apart.
5. **Drop the default look.** Indigo or violet gradients, tinted icon tiles, emoji as headings, pills on every value and glass cards are what a generator reaches for. Keep a colour when a brand token, logo or neighbouring screen uses it on purpose. Otherwise use neutrals and one accent that marks the thing the answer is about.
6. **Give the page a spine.** Align headings, labels, fields and actions to a few shared edges. Establish hierarchy through type, spacing, column width and weight. Try removing a surface before styling it. Replace nested cards, gratuitous gradients, coloured leading stripes, repeated icon tiles and heavy shadows when they do no useful work. Retain focus rings, handles, diagrams and meaningful status cues. Compare the result in grayscale.
7. **Make the next action legible.** Use verbs tied to consequences. Preserve the active object and scope. If someone acts on the phone slice of a chart, the saved review item should name the step and device. An empty queue needs a sensible next action. An unsuccessful search should preserve the query and scope. Never silently accept a guessed match.
8. **Give motion a job.** Animate the thing that changed from its previous position. Keep text sharp, controls stationary under the pointer and feedback close to the action. Prefer scoped transitions over a page-wide entrance. Check interruption, cancellation and reduced motion. Leave unrelated components alone.
9. **Design the narrow layout independently.** Preserve reading order before reducing text size. Collapse secondary tools ahead of essential information. Make actions work without hover. Keep a selected item and its effect close enough to understand together. Reuse shared primitives when a second screen has the same problem.

## Put the component in a real project

Choose the checks that could change the design. Keep the product’s own type, language and navigation. Mark design judgments as such.

- **Remove the showroom.** Mount the downloadable file with just its declared dependencies and a second dataset. Can the user tell what changed without a caption, tour or surrounding control panel? A Vue download needs a Vue mount. A phone-sized web preview proves only web layout.
- **Preserve the decision.** Try a keyboard selection, dismiss its menu and resume. Focus belongs near the trigger. On touch, repeat without hovering. When drag is essential, provide a precise alternative. A desktop action menu may become a sheet on a phone if it keeps the selection and a way back.
- **Stress the reading order.** Try double-length names, browser zoom and larger system text on native. Let the action row wrap before shrinking labels. Inspect the keyboard, safe areas and the last reachable action. Validate right-to-left layouts when supported.
- **Test the quiet version.** With motion reduced, the final state and feedback must still arrive. Replace blur with an opaque surface and check that layers remain distinguishable. Use a word or shape alongside any color that communicates a decision. Measure text on its actual background in both themes. Treat overlays, photos and gradients as requiring visual verification.
- **Review in batches.** Group related surfaces, record which builds and widths ran, then inspect representative screens plus every flagged exception. Reproduce a failure before changing a shared primitive. Retest its smallest and busiest consumers. Distinguish a source scan from a working interaction.

The browser helper flags possible text contrast issues only for simple opaque backgrounds. It also reports long-running motion under reduced motion. Verify each candidate in context. For native decisions consult [Apple’s design guidance](https://developer.apple.com/design/human-interface-guidelines/). Web contrast thresholds follow [WCAG contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

## Try to interrupt the interaction

For controls with motion, run this sequence on the real surface. Keep only the steps the interaction supports.

1. Press and hold before committing. A pressed state should acknowledge the input immediately. A network action must distinguish receipt from success.
2. Drag a short distance and reverse. Keep the grabbed point under the finger. Test scrolling past the control, leaving its bounds, cancelling and releasing near an edge. Provide a usable tap or keyboard route to the same outcome.
3. Reopen a drawer during dismissal or change a filter while results are arriving. Continue from the visible position. Check that the last intent wins, focus returns to a sensible place and no stale timer or response undoes the choice.
4. Repeat with motion off. For a held approval, the progress indicator can still communicate time. Cancellation should leave no pending approval. Check that one completed hold emits one event and one visible confirmation.

## Take a second look

The first pass usually stops at tidier. Capture the finished screen and look at it as a stranger.

- Shrink it to a quarter of its size. The first thing you can read should be the answer.
- Run scripts/inspect.js again. Look at each entry in repeatedNumbers and either remove the repeat or name the reason it stays.
- Compare it with the first screenshot. If the same task is still hard, revisit the structure. Keep familiar placement when it helps returning users.

Fix what you find and capture again. One honest second pass is enough.

## Check the whole journey

Exercise the original task and one plausible wrong turn. Try long content, a repeated action, empty and error states where relevant. Check keyboard navigation, visible focus, touch, theme contrast and horizontal overflow. Compare mobile at 320 and 390 CSS pixels with desktop. For changes to native UI, report whether a native build ran.

Verify the underlying value and any state that had to survive. On a funnel, distinguish a missed first tap from an abandoned session. Keep sample data labelled. Compare matched before and after frames. If the cleaner interface hides a critical option or makes recovery harder, revise it. Never optimize solely for the scanner.

Return the change, how to try it, evidence and any unverified states. A screenshot comparison does not establish a conversion lift. Do not publish, spend, or change live data as part of this skill.
