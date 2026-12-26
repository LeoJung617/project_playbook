# Define: why we do this, and how we will see that it worked

**Starts from:** the user's request.
**Leaves:** the 1-3-9 in the instruction file, PLAN.md 1-3, PROGRESS.md 1. No solutions, items or tasks yet.

1. **Gather.** Read the answers to the start message and what already exists (files, messages, earlier work). Keep the user's reasons, wishes and worries in their own words.
2. **Build the 1-3-9** as `principle.md` says ('Build it').
3. **Say how it will be seen.** For each What, write what will be visible once it is met, so that someone else could tell: "she sees on Monday morning what to reorder", not "better overview". If only real use can show it, write that too.
4. **Draft the scope and the risks** (PLAN.md sections 2 and 3, from `assets/PLAN.md`). Who will use it, where and on what device, once or kept running: guess what is cheap to correct and mark it `(guess)`. Ask in the message of step 6, do not guess, about a program, device or habit that the user's own daily part will depend on (what they open their files with, whether there is a printer).
   - Extra care: yes when payments, personal data or a live system are involved. It adds the lines on trust and access in DESIGN.md section 1 and one more security review before release.
   - Laws and terms: name what applies and where (personal data, copyright, rules of the field, AI). Study reads the text.
   - Risks: the three to five that would really hurt, each with the sign that it is happening.
   - Offer a cost and benefit check when money is spent or earned, or the work takes weeks. If they want it, it becomes a question for study.
5. **Hold the result against the Whats.** Would the thing described in section 2 reach all three? If not, propose what would.
6. **Show it once, then write.** In one message: what `principle.md` step 5 lists, with what we are least sure of kept for the very end. Before that end, a line each: what we will have in the end, and how we will see that each What is reached; what we will not do; what you took as given (who uses it, where, for how long, which laws); the risk that matters most; what study will look into and how far (a few sources for each question, unless they want more), and, if you can start other agents, whether several may look at once (faster, more tokens). The user corrects it in one reply. What they say about their own wishes is settled. A guess about the world stays a guess until someone has looked, however sure they are. Once someone has, name the next most uncertain guess as the one we are least sure of in PLAN.md. Then write PLAN.md, the instruction file as below, and PROGRESS.md: copy the whole of `assets/PROGRESS.md` and fill in what is known, such as the pace if they named one.

## The instruction file

There is one per project, made from `assets/project-instructions.md`: the 1-3-9, the project lines, the working rules. As long as no command is known, one line says "decided in setup"; those that can never apply are left out (a text has no type check). The working rules stay ('Other systems' only if there are any).

- Only Claude Code works on the project: `CLAUDE.md`. Another AI tool, or several: `AGENTS.md`, which Claude Code also reads when there is no `CLAUDE.md` (a version too old for that needs a `CLAUDE.md` with the single line `@AGENTS.md`).
- One of them exists already: merge into it. Never keep the same text in both.
- `Playbook` is the edition you are using (the number is in the template); `Apply` is the user's choice from the start.

## When the project already has its 1-3-9

A new request does not get a second one. Ask why the request matters until the answer is one of the Whats; then do steps 3-6 for this request only, showing only what it adds and not the 1-3-9 again, and add to PLAN.md. If the answer never reaches a What, or the request goes against a How, that is a conflict: settle it first (`principle.md`, 'When work conflicts with it'). Study and design follow for what is new in it, not for the whole again: a request that opens no question about how to do it needs only its item and its tasks (`stages/design.md`, parts 1 and 4), and they go into this same message.

Next: `stages/study.md`, or the next stage of a custom choice.

## Before you finish

- There is exactly one Why, three Whats and nine Hows, and the user confirmed them. The Why names a reason, not a solution, and every line is understood at first reading by someone who was not there.
- PLAN.md section 1 shows the whys one after the other, how each What will be seen, why we believe the Why and each What (fact or guess), and what we are least sure of, with an easy way to find out.
- Deadline, what must be protected, laws and terms, and what happens after release each have an answer; "none" counts.
- The result was held against the three Whats, and what will not be done is written.
- Each risk has a response and a sign that it is happening.
- Everything the user has not confirmed is marked as a guess, and so is everything about the world that nobody has looked at, even if the user is sure.
