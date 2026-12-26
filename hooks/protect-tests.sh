#!/usr/bin/env bash
# Asks the human before an existing test file (already in git) is edited. New tests are not blocked.
# Turn off: create .claude/allow-test-edits in the project.
input=$(cat)
file=$(printf '%s' "$input" | sed -n 's/.*"file_path"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -n1)
[ -z "$file" ] && exit 0
root="${CLAUDE_PROJECT_DIR:-$PWD}"
[ -f "$root/.claude/allow-test-edits" ] && exit 0
case "$file" in
  */test/*|*/tests/*|*/__tests__/*|*/spec/*|*.test.*|*.spec.*|*_test.*|*/test_*|*Test.*|*Tests.*|*_spec.*) ;;
  *) exit 0 ;;
esac
# Ask git in the file's own folder: an agent may work in a second copy (worktree).
git -C "$(dirname "$file")" ls-files --error-unmatch -- "$file" >/dev/null 2>&1 || exit 0
printf '%s\n' '{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"ask","permissionDecisionReason":"This edits an existing test. If the test is wrong, explain why to the user first. If the edit is only to make it pass, refuse."}}'
exit 0
