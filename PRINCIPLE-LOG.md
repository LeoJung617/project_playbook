# 1-3-9 log
<!-- Never loaded automatically. Read it on a conflict or a change. The 1-3-9 itself is at the end of AGENTS.md. -->

## Grounds
<!-- What each line stands on. fact = checked; assumption = believed, not checked. Update in place. -->
- Why: fact, 다만 아직 적은 수. AI에게 그냥 맡긴 다섯 번 모두 시킨 것은 잘 만들었지만, 견주어 본 에이전트는 진짜 문제가 덜 풀렸다고 봤다(eval/TASKS.md의 'none' 줄).
- What 1: fact, 다만 아직 적은 수. AI에게 그냥 맡기면 왜 필요한지 묻지 않고 시킨 대로 만든다. 플레이북 없이 해 본 다섯 번 가운데 네 번은 이유를 묻지 않았고, 한 번은 무엇을 정하려는지 물었지만 자기 짐작대로 만들었다.
- How 1.3: 저장소 주인의 결정(2026-12-26). 사람을 대상으로 한 디자인 실험이 뒷받침한다(catalog의 examples-meta, parallel-prototyping). 에이전트에게도 그런지는 assumption이다. 한 번 해 본 조사에서는 차이가 작았다.
- What 2: 2.2는 fact. 만든 쪽의 자기 검토는 놓치는 게 있다. 7.3.0과 8.0.0 시범 실행에서 독립 검토가 자기 검토에서 못 본 잘못을 찾았다(eval/TASKS.md). 2.1은 assumption. 중간에 방향을 확인하면 끝에서만 볼 때보다 덜 어긋난다는 것은 아직 재 보지 않았다.
- What 3: 끝난 결과물도 시간이 지나면 낡는다는 것은 fact(정기 점검에서 오래된 근거가 나와 7.3.1로 고쳤다, issue 24). 안전장치가 지켜보는 것보다 낫다는 것은 Google SRE 책의 경험이고, 이 플레이북에서는 assumption이다.
- Weakest: 플레이북을 쓰면 진짜 문제를 더 잘 푼다. 같은 과제를 플레이북을 쓰고 한 번, 안 쓰고 한 번 하고 어느 쪽인지 모르는 에이전트가 채점하는 비교를 두 번 했다. 2026-12-24(7.4.0)에는 두 과제 모두, 2026-12-26(8.0.0)에는 세 과제 모두 플레이북 쪽이 진짜 문제에 더 맞았다. 다만 과제마다 한 번씩뿐이고 사용자 역할과 채점을 모두 에이전트가 했으므로 아직 가정이다. Small test: 실제 작은 일 하나를 플레이북을 쓰고 한 번, 안 쓰고 한 번 하고 사용자가 어느 쪽이 문제를 풀었는지 판정한다.

## Changes
<!-- One line per change, exception or ground result, newest last. -->
v1 2026-12-24 set up. Why: AI와 하는 일이 시작부터 운영까지 진짜 문제를 푸는 데서 벗어나지 않게 한다.
v2 2026-12-26 every line reworded and rearranged. What 1 "진짜 문제에서 시작한다", What 2 "문제가 풀렸는지 확인하고 끝낸다", What 3 "운영 중에도 목적에 계속 맞는다" → 시작할 때 / 만드는 동안 / 프로젝트가 끝난 뒤. How 1.2 merged into 1.1; 2.1 (done when) moved to 1.2; 2.1 new (check at every important step); 1.3 "검증된 방법을 먼저, 없을 때만 새로" → both sides, compared; 3.1 and 3.2 merged into a built-in guard; 3.2 new (documents in the words people use). Why: "사람이 쓰지 않는 언어를 너무 많이 써", "바텀업 톱다운을 같이 하는 거야", "다 만들고 나서 체크하는 것보다 처음에 방향대로 가고 있는지", "프로젝트를 100개라면 100개를 다 볼 수 없잖아 … 장치를 마련해야 된다는 거지", "What 1, 2, 3이 뭔가 탁탁탁 맞아서 9개로 연결되는 것 같진 않아".
