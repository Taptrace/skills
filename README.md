# Taptrace UI

A design review skill for coding agents. Give it a screen, one task and something the user needs to keep.

> Use $taptrace-ui to review my poster search. Help me find Kindred if I type Kinderd. Keep my query visible, stay inside the current collection and let me add the right poster in one click.

In the Taptrace demo, the first version returned an empty screen. The revision shows the closest poster when you swap two letters. The agent implements the change in your project. This skill supplies review guidance and a browser check, without a search service or paid component source.

Try two more searches. A file outside the active collection should stay hidden. An unrelated query should still offer a way to start over.

## Install

[Download the skill ZIP](https://github.com/Taptrace/skills/releases/latest/download/taptrace-ui.zip) or [read the instructions](skills/taptrace-ui/SKILL.md) first.

Extract the `taptrace-ui` directory into `~/.codex/skills/` for Codex or `~/.claude/skills/` for Claude Code. If a folder with that name already exists, review it before replacing it. Start a fresh session and mention the skill by name.

## Try it on your own UI

- **Review only** — “Use taptrace-ui on my mobile onboarding. Where might someone hesitate when skipping setup? Leave the code unchanged.”
- **Implementation** — “Use taptrace-ui on our inbox. Help me recover from a search with no matches without clearing my filters. Test keyboard and touch.”
- **Visual cleanup** — “Check for repeated panels and leading stripes. Keep any lines that help me drag, compare or navigate.”

## Optional browser check

The [inspection script](skills/taptrace-ui/scripts/inspect.js) runs in a rendered document and returns CSS selectors for possible decorative rails, clipped control labels and unnamed controls. It also checks for document overflow. It needs no API key or npm packages. It reads the current DOM without changing it or making network requests.

With an existing Playwright page, run the following from the repository root.

```js
import { readFile } from 'node:fs/promises'
const source = await readFile('skills/taptrace-ui/scripts/inspect.js', 'utf8')
const findings = await page.evaluate(source)
console.log(findings)
```

A hit is a reason to look closer. A clean report does not establish accessibility or predict what real users will do. The script does not inspect native views, shadow roots or embedded frames.

The download contains the skill and the optional check. The [Taptrace component library](https://taptrace.dev/components) is separate.
