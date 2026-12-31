# Taptrace UI

Give your coding agent a messy screen, one task and the interactions that need to survive the redesign.

> $taptrace-ui Clean up this dashboard. Make the biggest drop easy to find. Keep the filters and review queue.

We tried it on Journey Explorer. In a sample invite flow, 29 of 94 people tapped Members when the expected first tap was Share. The old dashboard buried that detail below four panels. The new chart lets you pick a step, compare phone and desktop results, then flag the exact step and device for review. A missed first tap alone doesn't tell you whether someone gave up.

The browser check flagged four potential nested panels at 390px before the change and none after. The more useful test was whether we could still switch devices, flag a step and undo the flag without losing our place.

## Install

[Download the skill ZIP](https://github.com/Taptrace/skills/releases/latest/download/taptrace-ui.zip) or [read the instructions](skills/taptrace-ui/SKILL.md) first.

Extract the `taptrace-ui` directory into `~/.codex/skills/` for Codex or `~/.claude/skills/` for Claude Code. If a folder with that name already exists, review it before replacing it. Start a fresh session and mention the skill by name.

## Try it on your own UI

- **Review only** — “Use taptrace-ui on my mobile onboarding. Where might someone hesitate when skipping setup? Leave the code unchanged.”
- **Implementation** — “Use taptrace-ui on our inbox. Help me recover from a search with no matches without clearing my filters. Test keyboard and touch.”
- **Visual cleanup** — “Check for repeated panels and leading stripes. Keep any lines that help me drag, compare or navigate.”

## Optional browser check

The [inspection script](skills/taptrace-ui/scripts/inspect.js) runs in a rendered document and returns CSS selectors for potentially redundant panels, repeated controls, small targets, decorative rails, clipped control labels, unnamed controls and figures repeated in the first view. It also checks for document overflow. It needs no API key or npm packages. It reads the current DOM without changing it or making network requests.

With an existing Playwright page, run the following from the repository root.

```js
import { readFile } from 'node:fs/promises'
const source = await readFile('skills/taptrace-ui/scripts/inspect.js', 'utf8')
const findings = await page.evaluate(source)
console.log(findings)
```

A hit is a reason to look closer. A clean report does not establish accessibility or predict what real users will do. The script does not inspect native views, shadow roots or embedded frames.

The download contains the skill and the optional check. The [Taptrace component library](https://taptrace.dev/components) is separate.
