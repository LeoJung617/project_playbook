# Define: why we do this, and how we will see that it worked

Ends with the 1-3-9 in the instruction file and PLAN.md sections 1-3. No solutions, items or tasks yet.

1. **Gather.** Read what the user said and what already exists (files, messages, earlier work). Keep their reasons, wishes and worries in their own words.
2. **Ask what you cannot know**, in one message, leaving out what they already said: what they want to have in the end, by when, what must be protected (what hurts if it leaks or breaks), and whether it is used once or kept running.
3. **Build the 1-3-9** with the user, as `principle.md` says ('Build it').
4. **Say how it will be seen.** For each What, write what will be visible once it is met, so that someone else could tell: "she sees on Monday morning what to reorder", not "better overview". If only real use can show it, write that too.
5. **Draft the scope and the risks** (PLAN.md sections 2 and 3, from `assets/PLAN.md`), everything not yet confirmed marked `(guess)`.
   - Protection level: high when money, personal data or a live system is involved; otherwise standard.
   - Laws and terms: name what applies and where (personal data, copyright, rules of the field, AI). Study reads the text.
   - Risks: the three to five that would really hurt, each with the sign that it is happening.
   - Offer a cost and benefit check when money is spent or earned, or the work takes weeks. If they want it, it becomes a question for study.
6. **Hold the result against the Whats.** Would the thing described in section 2 reach all three? Would something simpler? If so, propose it. The user decides.
7. **Confirm and write.** Show sections 1-3 in one go, with what study should find out and how long it may look, and let the user correct it all in one reply. Then write PLAN.md, and the instruction file as below.

In depth, this takes three confirmations: the Why, the 1-3-9, and the scope with its risks. Simple puts all of it into one.

## The instruction file

There is one per project, made from `assets/project-instructions.md`: the 1-3-9, the project lines, the working rules as they are. Commands that are not known yet stay as "decided in setup".

- Only Claude Code works on the project: `CLAUDE.md`. Other agents, or several: `AGENTS.md`, which Claude Code also reads when there is no `CLAUDE.md` (a version too old for that needs a `CLAUDE.md` with the single line `@AGENTS.md`).
- One of them exists already: merge into it. Never keep the same text in both.
- `Playbook` is the edition you are using; `Apply` is the user's choice from the start.

## When the project already has its 1-3-9

A new request does not get a second one. Ask why the request matters until the answer is one of the Whats; then do steps 4-7 for this request only and add to PLAN.md. If the answer never reaches a What, that is a conflict: `principle.md`, 'When work conflicts with it'.

Next: `stages/study.md`, or the next stage of a custom choice.

## Before you finish

- There is exactly one Why, three Whats and nine Hows, and the user confirmed every line. The Why names a reason, not a solution.
- PLAN.md section 1 shows the chain of whys, what the Why and each What stand on (fact or guess), the weakest of these with a small test, and how each What will be seen.
- Deadline, what must be protected, laws and terms, and what happens after release each have an answer; "none" counts.
- The result was held against the three Whats, and what will not be done is written.
- Each risk has a response and a sign that it is happening.
- Everything the user has not confirmed is marked as a guess.
