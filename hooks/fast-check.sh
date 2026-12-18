#!/usr/bin/env bash
# 턴을 끝내기 전에 프로젝트의 빠른 검사(타입·린트 등)를 돌린다.
# 켜기: 프로젝트에 .claude/fast-check 파일을 만들고 명령 한 줄을 적는다. 파일이 없으면 아무것도 하지 않는다.
# 바뀐 파일이 없으면(질문에만 답한 턴) 건너뛴다. 실패하면 출력과 함께 턴 종료를 막는다.
# 이미 한 번 막아서 이어진 턴(stop_hook_active)이면 다시 막지 않는다. 이번 일과 상관없는 실패로 되풀이되지 않게.
input=$(cat)
printf '%s' "$input" | grep -q '"stop_hook_active"[[:space:]]*:[[:space:]]*true' && exit 0
root="${CLAUDE_PROJECT_DIR:-$PWD}"
cfg="$root/.claude/fast-check"
[ -f "$cfg" ] || exit 0
cmd=$(grep -v '^[[:space:]]*#' "$cfg" | grep -v '^[[:space:]]*$' | head -n1)
[ -z "$cmd" ] && exit 0
if git -C "$root" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  [ -z "$(git -C "$root" status --porcelain 2>/dev/null)" ] && exit 0
fi
cd "$root" || exit 0
out=$(bash -c "$cmd" 2>&1) && exit 0
printf '빠른 검사 실패 (%s):\n%s\n' "$cmd" "$(printf '%s' "$out" | tail -n 40)" >&2
exit 2
