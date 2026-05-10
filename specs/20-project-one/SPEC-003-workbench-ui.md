# SPEC-003 Workbench UI

## Spec ID

`SPEC-003-workbench-ui`

## Owner

Project One orchestrator.

## Context

Company Brain must feel ambient, not dashboard-first. The demo UI should show memory entering the flow of work through a preflight surface.

## Goal

Build a polished static workbench that lets a judge understand the product moment quickly.

## Non-Goals

- No analytics dashboard.
- No generic enterprise search UI.
- No auth or settings surfaces.

## Requirements

- First screen centers on "What are you about to assign?"
- Show subtle company-state metadata.
- Reveal source deck and trace as evidence, not primary navigation.
- Make preflight result and worker brief the center of gravity.
- Include a demo reset path and three task chips.

## Acceptance Criteria

- The UI can be opened directly as a local HTML file.
- The blocked case is obvious within one click.
- Text does not overflow compact controls.
- The interface reads as a focused workbench, not a dashboard.

## Atomic Tasks

- `TASK-003-workbench-ui.md`

## Verification

Open the HTML file locally and run through the demo path at desktop size.

## Risks

- Risk: dashboard gravity. Mitigation: keep layout action-first and reserve trace/source details for supporting evidence.
