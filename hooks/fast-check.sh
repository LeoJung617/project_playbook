#!/usr/bin/env bash
# Runs the project's fast check (types, lint, ...) before a turn ends.
# Turn on: write one command line in .claude/fast-check in the project. Without that file it does nothing.
# Approval: a command in a repository file may have been put there by someone else, so it runs only when the user's
#   ~/.claude/fast-check-approved has the line "<project path> <sha256 of the command>". Otherwise it prints that line instead. A changed command needs approval again.
# Skips turns with no changed files (turns that only answered a question). On failure, blocks the turn from ending and shows the output.
# Does not block again in a turn that continues after one block (stop_hook_active), so an unrelated failure does not loop.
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
  msg="Fast check not run: the command in .claude/fast-check ($cmd) is not approved yet. If it is right, add this line to $approved: $line"
  msg=${msg//\\/\\\\}; msg=${msg//\"/\\\"}
  printf '{"systemMessage":"%s"}\n' "$msg"
  exit 0
fi
cd "$root" || exit 0
out=$(bash -c "$cmd" 2>&1) && exit 0
printf 'Fast check failed (%s):\n%s\n' "$cmd" "$(printf '%s' "$out" | tail -n 40)" >&2
exit 2
