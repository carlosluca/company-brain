# Spec System

## Purpose

Specs convert strong ideas into small, testable work units that fresh agents can execute without broad context.

## Mandatory Workflow

Every substantial project moves through:

1. `concept-one-pager.md`
2. `project-brief.md`
3. `specs/.../SPEC-###.md`
4. atomic task files
5. implementation
6. verification
7. critique and iteration

## Spec Gate

Do not create a large implementation prompt unless a spec exists and the first atomic task is defined.

## Spec Naming

- Discovery specs: `specs/10-discovery/SPEC-###-short-name.md`
- Project one specs: `specs/20-project-one/SPEC-###-short-name.md`
- Project two specs: `specs/30-project-two/SPEC-###-short-name.md`
- Project three specs: `specs/40-project-three/SPEC-###-short-name.md`
- Cross-cutting specs: `specs/90-cross-cutting/SPEC-###-short-name.md`

## Atomic Task Rule

Each atomic task must cover exactly one behavior, component, screen, research dossier, asset batch, test surface, or demo artifact.

If a task needs broad context, split it.

## Atomic Task Contract

Every task must define:

- owner
- objective
- required context
- files allowed to change
- exact output
- acceptance criteria
- verification
- risks and forbidden actions

## Completion Standard

A task is complete only when:

- output files exist
- acceptance criteria are met
- verification has run or the blocker is documented
- the worker summarizes changes and residual risks

