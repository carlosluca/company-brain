#!/usr/bin/env bash

set -euo pipefail

if [[ -z "${OPENAI_API_KEY:-}" ]]; then
  echo "OPENAI_API_KEY is not set."
  echo "Export it in your shell, then rerun this script."
  exit 1
fi

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../.." && pwd)"
SCRIPT_PATH="${HOME}/.codex/skills/.system/imagegen/scripts/image_gen.py"
INPUT_PATH="${ROOT_DIR}/projects/project-one/design/imagegen/screen-prompts.jsonl"
OUTPUT_DIR="${ROOT_DIR}/projects/project-one/design/imagegen/output"

python "$SCRIPT_PATH" generate-batch \
  --input "$INPUT_PATH" \
  --out-dir "$OUTPUT_DIR" \
  --model gpt-image-2 \
  --size 3840x2160 \
  --quality high \
  --output-format png \
  --no-augment \
  --concurrency 2 \
  --force

echo "Rendered screens to ${OUTPUT_DIR}"
