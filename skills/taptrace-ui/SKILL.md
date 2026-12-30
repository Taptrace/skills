---
name: taptrace-ui
description: Review and refine working product interfaces from a user's first tap through the result. Use for UI polish, ambiguous actions, repetitive AI-generated layouts, and mobile or keyboard friction. Supports web and native reviews. Does not provide a component library or predict real user behaviour.
---

# Taptrace UI

Start with a decision someone has to make on this screen. Work within the requested scope. For a review, return findings. When asked for a fix, implement and test the smallest coherent change.

## 1. Name the task and the thing to protect

Write one sentence in the user's language. “Find the Kindred poster despite a typo, without leaving the current collection.” Identify the object, the change, and what must survive. If the task is unclear, say which task you assumed.

Look at the first viewport before reading implementation details. Pick the first control you would try. Name a plausible wrong turn. Treat that as a hypothesis until observed in user tests. Record a before state with safe sample content when possible.

## 2. Inspect the moment of doubt

Follow the action into its next state. For a selection, try none, one, several, then all. Read the primary action in isolation. Could a user tell what it will affect? Check the confirmation, result and recovery against the same selection. Look for an accurate preview paired with a vague button, a hidden consequence or a stale count.

When a browser is available, optionally evaluate scripts/inspect.js in the page under review. It returns counts and selectors for review, makes no edits and sends nothing. Check each candidate visually. It only sees ordinary DOM elements in the current document. Inspect native screens separately.

## 3. Refine in this order

- **Outcome.** Use a verb and the actual object. Beside a poster, “Add to press kit” names the destination. Once added, show membership and offer undo. A blank selection should leave a safe, understandable next step. Preserve deliberate confirmation for consequential actions.
- **Reading order.** Align comparable values on shared edges. On phones keep the field name, previous value and proposed value together. Make unchanged content legible. Never rely on colour alone for the meaning of a change.
- **Visual editing.** Look for repeated explanations, a panel around every line, coloured leading stripes and shadows that imitate borders. Try a flat row, a quiet divider or a short state label. Keep controls, focus rings, handles, hierarchy guides and colours with a real job. Preserve the product's typography and character.
- **Motion.** Let the thing being changed move. Keep the pointer target stationary during a press. If the user cancels or undoes, show exactly what came back. Check the same task with reduced motion and a keyboard. For touch, distinguish scrolling from dragging.
- **Useful states.** Try long content, a failed operation, an empty result and a repeat tap where applicable. Keep work recoverable. An empty inbox, an unsuccessful search and missing permissions need different next actions.

## 4. Use this test for search and filtering

Try an existing name, then swap two adjacent letters. If the second search dead-ends, consider one helpful near match. Keep the query intact, prefer direct results and label suggestions explicitly. Restrict results to the current scope before ranking. Never auto-select a guess. Check an unrelated query, an empty collection, two plausible matches, and a match outside the active folder. Preserve any previous selection and verify undo removes only the new item.

## 5. Prove the result

Compare the same data at a narrow width and a wide width. Check text wrapping, obscured controls, visible focus, contrast and theme changes. For web, try 320 and 390 CSS pixels as well as desktop. For native, test on a device or simulator if available. State what you actually tested.

Report the highest-impact issue first, the specific change, then observable evidence. Verify preserved values as well as changed ones. A new success toast alone proves neither. Never claim conversion gains from a visual review.
