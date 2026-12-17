#!/usr/bin/env bash
# 기존 테스트 파일(git에 이미 있는 것)을 고치려 하면 사람에게 묻는다. 새 테스트는 막지 않는다.
# 끄기: 프로젝트에 .claude/allow-test-edits 파일을 만든다.
input=$(cat)
file=$(printf '%s' "$input" | sed -n 's/.*"file_path"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -n1)
[ -z "$file" ] && exit 0
root="${CLAUDE_PROJECT_DIR:-$PWD}"
[ -f "$root/.claude/allow-test-edits" ] && exit 0
case "$file" in
  */test/*|*/tests/*|*/__tests__/*|*/spec/*|*.test.*|*.spec.*|*_test.*|*/test_*|*Test.*|*Tests.*|*_spec.*) ;;
  *) exit 0 ;;
esac
git -C "$root" ls-files --error-unmatch -- "$file" >/dev/null 2>&1 || exit 0
printf '%s\n' '{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"ask","permissionDecisionReason":"기존 테스트 수정입니다. 테스트가 틀렸다면 이유를 먼저 사용자에게 설명하세요. 통과시키려고 고치는 것이면 거절하세요."}}'
exit 0
