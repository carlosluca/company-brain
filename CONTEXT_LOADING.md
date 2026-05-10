# Context Loading

## Principle

Load the least context that can produce a correct result. Use indexes to navigate, not broad repo reads.

## Default Load Order

1. `AGENTS.md`
2. `STATUS.md`
3. `CONTEXT_LOADING.md`
4. `context/00-index/master-index.md`
5. Assigned brief, spec, or task
6. Only the files named by the task or index

## Loading Levels

### Level 0: Orientation

Use for status checks and routing.

- `AGENTS.md`
- `STATUS.md`
- `context/00-index/master-index.md`

### Level 1: Discovery Task

Use for rules, sponsor, user problem, frontier pattern, or idea-bank work.

- Level 0 files
- relevant `discovery/` folder
- relevant `context/` folder
- relevant template

If the output is text-heavy and requires Carlos' interpretation, also load:

- `context/40-design-excellence/midbrain-html-reading-doc-style.md`
- `templates/html-reading-doc.html`

### Level 2: Spec Task

Use for writing or reviewing specs.

- Level 0 files
- `SPEC_SYSTEM.md`
- target concept one-pager or project brief
- target spec folder

### Level 3: Implementation Task

Use only after a spec and atomic task exist.

- Level 0 files
- target spec
- target atomic task
- exact project files named by the task
- relevant tests/checks

## Anti-Bloat Rules

- Do not read all templates unless template work is assigned.
- Do not read all discovery folders for a single dossier.
- Do not read all project folders for one project task.
- Summarize findings into the assigned artifact instead of carrying raw notes forward.
- If a worker needs broad context, split the task.
