---
name: playbook-study
description: "Playbook stage 조사 (study): time-boxed research of verified methods (papers, similar services, open source) for each root need, judged use as is / adapt / build new, written to STUDY.md (조사서) with a one-line verdict in PLAN.md chapter 3. Use only when the user runs /playbook-study or names this procedure."
disable-model-invocation: true
---
# 조사 (계획서 3장, 조사서)

1. PLAN.md 2장의 근원 니즈(N-번호)를 읽는다. 조사에 쓸 시간을 사용자와 먼저 정한다(작은 일 30분, 큰 일 하루 안팎).
2. 프로젝트 문서 폴더에 STUDY.md가 없으면 이 스킬 폴더의 `assets/STUDY.md`를 복사하고 머리말 id를 새로 만든다.
3. 니즈마다 방법을 찾는다: 논문(정량 결과와 조건), 유사 서비스(운영 사례), 오픈소스(최근 릴리스·라이선스). 원문을 열어 실제로 그 말을 하는지 확인한 것만 쓴다. 원문을 열지 못한 방법은 그렇게 적고 C로 매긴다.
   계획서 0장에 관련 법령·약관이 있으면 현행 원문(시행일, 최근 개정, 곧 시행될 개정)을 열어 설계에 영향을 주는 의무(보관 기한, 동의, 고지, 표시)를 조사서 '관련 법령' 표에 확인한 날과 함께 적는다. 원문을 열지 못했으면 그렇게 적고 사람 확인으로 남긴다.
4. 검증 정도를 붙인다: A 검증됨 / B 유사 사례 있음 / C 근거 약함.
5. "그대로 쓴다 / 고쳐 쓴다 / 새로 만든다"로 정하고 이유와 반대 근거를 한 줄씩 쓴다. 새로 만들면 기존 방법으로 안 되는 이유를 남긴다.
6. STUDY.md에 니즈별로 쓰고, PLAN.md 3장 표에 한 줄씩 옮긴다.
7. '새로 만든다'는 사용자 승인을 받는다. 다음은 `/playbook-design`.
