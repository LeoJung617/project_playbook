#!/usr/bin/env bash
# 턴을 끝내기 전에 프로젝트의 빠른 검사(타입·린트 등)를 돌린다.
# 켜기: 프로젝트에 .claude/fast-check 파일을 만들고 명령 한 줄을 적는다. 파일이 없으면 아무것도 하지 않는다.
# 승인: 저장소 파일에 적힌 명령은 남이 넣었을 수도 있으므로, 사용자 쪽 ~/.claude/fast-check-approved에
#   "<프로젝트 경로> <명령의 sha256>" 줄이 있을 때만 돌린다. 없으면 돌리지 않고 승인 줄을 알려 준다. 명령이 바뀌면 다시 승인.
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
if command -v sha256sum >/dev/null 2>&1; then sum=$(printf '%s' "$cmd" | sha256sum | cut -d' ' -f1)
else sum=$(printf '%s' "$cmd" | shasum -a 256 | cut -d' ' -f1); fi
line="$root $sum"
approved="$HOME/.claude/fast-check-approved"
if ! grep -qxF -- "$line" "$approved" 2>/dev/null; then
  msg="빠른 검사를 돌리지 않았습니다: .claude/fast-check의 명령($cmd)을 아직 승인하지 않았습니다. 이 명령이 맞으면 $approved 에 다음 한 줄을 더하세요: $line"
  msg=${msg//\\/\\\\}; msg=${msg//\"/\\\"}
  printf '{"systemMessage":"%s"}\n' "$msg"
  exit 0
fi
cd "$root" || exit 0
out=$(bash -c "$cmd" 2>&1) && exit 0
printf '빠른 검사 실패 (%s):\n%s\n' "$cmd" "$(printf '%s' "$out" | tail -n 40)" >&2
exit 2
