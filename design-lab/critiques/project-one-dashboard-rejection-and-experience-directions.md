# Project One Dashboard Rejection And Experience Directions

## Current Phase

Experience reframe after Carlos rejected the dashboard direction.

## Decision

Reject the current dashboard-shaped Project One direction.

The underlying product thesis is still useful: local-first artifact ingestion, worker receipts, verification gaps, proof replay, and generated submission material. The interface direction is the problem. The pitch currently reads as a command center with mission cards, worker lanes, timelines, receipts, gap panels, and export sections. That is operationally sensible, but it looks like the default AI operations dashboard. For a product-designer and HCI founder, that is not enough to win attention.

Carlos' critique is the primary input:

- The dashboard pitch feels unoriginal.
- It risks reading like AI slop.
- The product must not be a generic dashboard.
- The experience should feel premium, simple, elegant, delightful, and intentional.
- The mentality should be closer to Bauhaus, Apple, a visual agent canvas, or a virtual office / Smallville-like view.
- The demo needs a wow moment, not only a status overview.

## What To Keep

- Local-first proof pack from real repo artifacts.
- No backend, database, auth, or live agent dependency for the judged demo.
- Deterministic parser or cached fixture as the stable data source.
- Worker receipts, checks, risks, outputs, and next tasks as the substance.
- Replay mode that proves one founder coordinated a Codex agent army.

## What To Kill

- Dashboard as the primary metaphor.
- Kanban lanes, status cards, generic charts, admin tables, and side inspectors as the first screen.
- Dense "mission control" UI unless it is hidden behind a more original surface.
- Any pitch language that sounds like project management, observability, or yet another AI ops console.
- Visual systems that depend on many bordered cards to look complete.

## New Experience Principle

Project One should feel like an instrument, not a dashboard.

The first impression should be: "I have never seen agent work made tangible like this." The product should make invisible Codex collaboration visible through a simple, memorable interaction object. The proof data still exists, but it should be revealed through motion, space, zoom, or transformation instead of panels.

## Candidate Concepts

| Concept | Visual Language | Interaction Loop | Demo Moment | Engineering Complexity | Judgment |
| --- | --- | --- | --- | --- | --- |
| 1. Agent Canvas | Infinite white or dark canvas with restrained Bauhaus geometry: nodes, lines, labels, soft selection states, precise spacing, and one accent color. Think Miro plus Apple Keynote, not enterprise flowchart. | Carlos enters a goal. Luca splits it into visible task nodes. Worker nodes pulse as artifacts land. Selecting any node unfolds a proof receipt in place. The user zooms from mission to worker to file evidence without changing screens. | One click on "Replay Swarm" animates the whole hackathon: objective appears, Luca creates task nodes, workers branch out, artifacts snap into place, risks glow, and the final submission pack assembles. | Medium. Can be built fast with HTML/CSS/SVG or canvas using fixed demo data. Hard part is polish, not data. | Strongest primary direction. It preserves legibility, shows agent orchestration, and creates a memorable wow moment without overbuilding. |
| 2. Apple-Style Proof Object | A single centered object on a calm surface: a polished "proof puck" or "mission block" that unfolds into layers. Minimal chrome, large type, tactile transitions, monochrome base, exact accent use. | User starts with one object labeled Project One. Click or scrub reveals layers: mission, agents, receipts, checks, gaps, submission. Each layer is simple, almost like peeling an Apple product animation into its components. | The proof object rotates or unfolds into a stacked set of translucent layers: one founder on top, Luca below, workers below, artifacts below, verification below. It then compresses into a judge-ready proof pack. | Low to medium. Feasible as a static single-page experience with CSS transforms and curated data. | Best elegance direction. Less expressive than the canvas, but safest for a premium founder taste signal. |
| 3. Swarm Choreography | Full-screen kinetic map with tiny agent marks moving along paths from Luca to artifacts. More choreography than UI. Bauhaus poster discipline: circles, squares, lines, grids, and exact labels. | The user presses one command. The system becomes a performance: agents travel, split, pause for review, leave receipts, and converge into the final output. Receipts appear only when the user stops the motion or clicks a mark. | A 20-second live animation shows parallel Codex work as choreography, then freezes into an auditable proof map. Judges see both beauty and evidence. | Medium to high. Easy to make a rough version, hard to make it feel premium instead of screensaver. | High wow, but risky. Use as the replay mode inside Agent Canvas, not as the whole product. |
| 4. Luca Atelier | A premium creative studio surface. Left side is a single command input, center is a worktable, right side is an elegant stack of finished artifacts. No dashboard chrome. The metaphor is an atelier where Luca lays out work for review. | Carlos gives Luca a direction. Luca places briefs on the worktable. Workers return artifacts as physical tiles. Carlos reviews, accepts, rejects, or asks for the next move. | Luca clears the table, lays out six worker artifacts, highlights the weakest claim, then assembles the Loom outline and README sections in one graceful move. | Low. Mostly layout, states, and animation. Can reuse proof-pack data while avoiding dashboard structure. | Best "simple and shippable" direction if time is tight. It may be less visually novel than canvas, but it will not feel like generic AI ops. |
| 5. Smallville Workspace | Isometric or top-down miniature office/campus. Rooms represent strategy, design, build, QA, and demo. Agents move between rooms. Artifacts appear on desks or walls. Warm, delightful, spatial. | Carlos enters the virtual office. Luca is in the central room. Selecting a room opens the current task. Workers move through spaces as tasks progress. The final demo route is a guided walk through the building. | The roof lifts off the miniature office and the camera flies from Carlos' command room to design, build, QA, and submission rooms while receipts appear in context. | High. Strong art direction, spatial rendering, asset creation, responsiveness, and motion all matter. | Most delightful but riskiest primary direction. Use only if Carlos wants emotional charm over deadline certainty, or reduce it to a simple 2D floorplan. |
| 6. Bauhaus Signal Board | A severe, iconic control surface made from geometry: one mission circle, agent squares, artifact bars, verification triangles, and a final submission line. It looks more like a Dieter Rams object than an app. | The user operates a few controls: play, inspect, approve, next. The board changes state through precise geometric transformations. Text is minimal and only appears on focus. | A chaotic set of scattered proof fragments snaps into a perfect Bauhaus composition, proving that Luca organized the swarm. | Low to medium. Easy to build, hard to make self-explanatory. | Weakest as a standalone product because it may be too abstract for judges. Strong as a visual language layer for the Apple-style proof object. |

## Strongest Recommendation

Build the Agent Canvas as the primary direction, with Apple-style restraint.

Reason:

- It is not a dashboard.
- It makes parallel agent work visible in a way judges can understand quickly.
- It can show the existing proof-pack data without inventing live agent behavior.
- It creates a natural wow moment through replay and zoom.
- It supports HCI depth: spatial memory, direct manipulation, progressive disclosure, and artifact provenance.
- It can still ship in hackathon time if the data is fixed and the canvas is curated.

Recommended product phrasing:

> Project One is a visual agent canvas that turns Codex swarm work into a living proof map. Luca decomposes a founder's intent into task nodes, Codex workers return evidence, and the canvas replays how a solo founder produced a submission-grade body of work.

## Weakest Recommendation

Do not make the Bauhaus Signal Board the whole product.

Reason:

- It may delight designers but confuse judges.
- It risks becoming an abstract visual toy instead of a useful agent-work product.
- It hides the strongest substance: receipts, files, checks, risks, and generated submission assets.

The Smallville Workspace is also risky, but it has a clearer emotional hook. If used, it should be reduced to a lightweight 2D office map or demo vignette, not a full spatial app.

## Proposed Direction Stack

Use this stack for the next spec:

1. Primary surface: Agent Canvas.
2. Visual discipline: Apple-style restraint plus Bauhaus geometry.
3. Signature interaction: Replay Swarm.
4. Data model: existing proof-pack from repo artifacts.
5. Delight layer: subtle choreography, not decorative noise.
6. Fallback mode: Luca Atelier if canvas polish slips.

## Canvas Demo Loop

1. Start on a blank, quiet canvas with one object: "Win the Agents Track."
2. Carlos clicks "Split with Luca."
3. Luca creates task nodes: research, design, MVP plan, build, QA, demo.
4. Codex worker nodes branch outward and animate completion.
5. Artifacts snap onto nodes: files, checks, risks, and outputs.
6. Carlos clicks one artifact and sees a receipt unfold in place.
7. The system highlights unresolved gaps.
8. Carlos clicks "Assemble submission."
9. The canvas collapses into Loom outline, README sections, verification ledger, and next tasks.

## Visual Language For The Recommended Direction

- Background: premium dark or warm off-white, not generic slate dashboard.
- Geometry: circles for agents, rectangles for artifacts, thin lines for dependency/provenance, one large mission object.
- Type: large, sparse, confident labels; no tiny analytics text on first view.
- Motion: purposeful transitions only: split, branch, snap, unfold, collapse.
- Color: mostly monochrome with one precise accent, using status color only when meaningful.
- Density: low at first, rich on zoom or selection.
- Controls: minimal icon-like controls for play, inspect, approve, and export.
- Texture: none required. The wow comes from choreography and precision.

## Engineering Notes

The data architecture from the dashboard plan can survive almost unchanged:

- `source-manifest.json` still names trusted files.
- `proof-pack.json` still contains normalized workers, artifacts, checks, risks, and generated copy.
- The parser can remain deterministic and offline.
- The UI changes from screens to graph/canvas states.
- Receipt details become inline overlays or focused panels that feel spatial, not administrative.

Suggested build slice:

- One-hour fallback: curated SVG/HTML canvas with fixed nodes and replay animation.
- Three-hour target: proof-pack-driven canvas plus inline receipt reveal and submission assembly.
- Five-hour polish: responsive framing, smoother choreography, keyboard controls, screenshot QA, and demo timing.

## No-Go Criteria

Reject any implementation that:

- Opens with a dashboard.
- Uses a left nav plus cards plus metrics as the primary interaction.
- Looks like a task tracker, CRM, observability tool, or admin console.
- Requires live agent dispatch to feel impressive.
- Hides the proof story behind generic UI chrome.
- Uses animation without increasing comprehension.

## Luca Recommendation

Proceed with Agent Canvas as the new Project One experience direction.

Keep the proof-pack system. Replace the command center surface. The winning move is not "better dashboard design"; it is a new interaction metaphor for supervised agent work.
