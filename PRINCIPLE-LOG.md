# 1-3-9 log
<!-- Never loaded automatically. Read it on a conflict or a change. The 1-3-9 itself is at the end of AGENTS.md. -->

## Grounds
<!-- What each line stands on. fact = checked; assumption = believed, not checked. Update in place. -->
- Why: assumption. AI에게 그냥 맡기면 일이 진짜 문제에서 벗어나기 쉽다.
- What 1: fact, 다만 아직 적은 수. AI에게 그냥 맡기면 왜 필요한지 묻지 않고 시킨 대로 만든다. 플레이북 없이 해 본 다섯 번 가운데 네 번은 이유를 묻지 않았고, 한 번은 무엇을 정하려는지 물었지만 자기 짐작대로 만들었다(eval/TASKS.md의 'none' 줄, 2026-12-24와 12-25).
- What 2: fact. 만든 쪽의 자기 검토는 놓치는 게 있다. 7.3.0 시범 실행에서 독립 검토가 자기 검토에서 못 본 버그를 찾았고, 8.0.0 시범 실행에서는 검사를 모두 통과한 판매 보고서에서 따로 본 쪽이 잘못 여섯 개를 찾았다(eval/TASKS.md 결과 기록).
- What 3: fact. 끝난 결과물도 시간이 지나면 낡는다. 정기 점검에서 오래된 근거가 나와 7.3.1로 고쳤다(CHANGELOG 7.3.1, issue 24).
- Weakest: 플레이북을 쓰면 진짜 문제를 더 잘 푼다. 같은 과제를 있이, 없이 한 번씩 하고 어느 쪽인지 모르는 에이전트가 채점하는 비교를 두 번 했다. 2026-12-24(7.4.0)에는 두 과제 모두, 2026-12-26(8.0.0)에는 세 과제 모두 플레이북 쪽이 진짜 문제에 더 맞았다. 다만 과제마다 한 번씩뿐이고 사용자 역할과 채점을 모두 에이전트가 했으므로 아직 가정이다. Small test: 실제 작은 일 하나를 플레이북 있이, 없이 한 번씩 하고 사용자가 어느 쪽이 문제를 풀었는지 판정한다.

## Changes
<!-- One line per change, exception or ground result, newest last. -->
v1 2026-12-24 set up. Why: AI와 하는 일이 시작부터 운영까지 진짜 문제를 푸는 데서 벗어나지 않게 한다.
