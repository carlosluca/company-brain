# TASK-007D: Project One HTML Pitch Deck

## Objective

Create the actual HTML presentation for the Project One recommendation, using visual slides rather than a text-heavy memo.

## Inputs

- `orchestration/command-center/project-one-pitch-narrative.md`
- `design-lab/prompts/project-one-pitch-visual-spec.md`
- `projects/project-one/mvp-pitch-plan.md`
- `discovery/05-convergence-scorecards/integrated-convergence.md`
- `context/40-design-excellence/midbrain-html-reading-doc-style.md`

## Outputs

- `orchestration/command-center/project-one-pitch.html`
- `orchestration/command-center/project-one-pitch.md`

## Implementation Notes

- Rebuilt the deck as a 10-slide 16:9 HTML presentation.
- Added CSS-native visual modules for system loops, command-center wireframes, operating swimlanes, architecture, proof timeline, demo storyboard, and MVP scope.
- Kept the build recommendation cost/time-effective: local-first, repo-backed, no backend, no paid dependency, no live Codex dispatch dependency for the judged demo.
- Integrated the one-hour, three-hour, and five-hour build slice framing from the MVP pitch plan.

## Verification

- HTML parsed successfully with Python `HTMLParser`.
- Confirmed the deck has exactly 10 slide sections.
- Confirmed touched pitch files are ASCII-only.
- Confirmed the deck uses only the MidBrain hex palette: `#0a0a0a`, `#141414`, `#1e1e1e`, `#ffffff`, `#a1a1aa`, `#06efac`.
- Confirmed no obvious API key, token, secret, or password assignment was found by repo scan.
- `git diff --check` passed.
