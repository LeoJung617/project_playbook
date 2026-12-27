# The 1-3-9 principle

The few things that must not get lost while the work changes. Read this to build it (define, or principle only), when work conflicts with it, or when the user wants to change it.

- **1 Why**: the one root reason the work exists.
- **3 Whats**: the three things that must be achieved for the Why. Outcomes, not tasks.
- **9 Hows**: three for each What. Directions (what to favor, what to keep), not methods, tools, steps or dates.

It never grows. A line can be swapped, merged or reworded, but there is no second Why, fourth What or tenth How.

It lives in one place, the block in the instruction file (form: `assets/project-instructions.md`), because the agent reads that file every time. Principle only and no instruction file yet: make one with just this block and the lines `Playbook` and `Apply: principle only`. Where no agent will work (a club, a move), any note that the people involved look at will do; there, one sentence for people takes the place of the `Rule` line: "When we want something that goes against a line, we first decide: keep the line, change it, or make an exception once." What the lines stand on is in PLAN.md section 1; changes and exceptions are in PROGRESS.md section 3. Without project documents, keep both in a short `PRINCIPLE-LOG.md` next to the block, and name that file in a line under it, so that the next session finds it.

## What a line stands on

Every line stands on a fact or a guess. A fact is something someone has looked at. A guess is believed but not checked, and it feels exactly like a fact, so ask how we know. It does not become a fact because the user sounds sure or because everyone does it. A wish needs no proof, but the line stands on what must be true for the wish to matter.

When it is hard to tell, one or two of these settle it: How do we know? Where did it come from, and does that reason still apply? What would prove it wrong? What would we do if it were not true?

## Build it

Draft every step from what the user already said and what you can look up. The user sees it once, as a whole (step 5). Ask before that only when a step is missing that nobody but the user can know, and then only that. Do not think about solutions yet.

**In depth** does everything below. **Quick** goes two or three whys deep and leaves out 'Take apart'.

### 1. Five whys, down to the Why

Start from what the user asked for. Ask why it matters, then why that answer matters, and go on.

- Five is a guide. Stop when the answer is an end in itself or something checked, or when one more why would fit any project at all ("to be happy").
- Look instead of remembering: when a step can be checked (numbers, messages, the thing itself), check it.
- Two answers to one why: follow both one step further; if you cannot tell which is the root, that is the question to ask.
- Read the chain backwards with "therefore". Where it does not follow, the request may not serve the reason; say so.

The Why has one reason. It names a reason, not a solution: "small teams keep losing customer requests, and that has to stop", not "build a CRM". Test: if the solution did not exist, would it still make sense?

### 2. Take apart and put together, to the 3 Whats

- **Take apart** (in depth): list what the work takes for granted, one line each, fact or guess. For the ones that matter most, keep asking why until something simply true, or something the user can change, is left. Ask what the smallest version that still reaches the Why would be; the rest is often habit.
- **Put together**: from what survived (quick: from the whys), sketch two or three different sets of Whats and pick one. Compare with how others do it only afterwards.
- Keep three, by four tests. Needed: without it, the Why fails. Enough: with all three, the Why is mostly reached. Distinct: no two overlap. Grounded: it stands on more than "that is how it is done".
- If more than three are left, merge them or ask which matter most. The rest may be Hows, or items later.

### 3. Three directions each, the 9 Hows

A How settles a future disagreement: "favor X over Y" does, "do good work" does not. It serves its own What directly, works against no other What, and names no tool, step or date.

### 4. Write every line so that it is understood

People read these lines who were not in the conversation, and an agent reads them at the start of every session. A line that needs an explanation next to it is not finished: put the explanation into the line.

- One or two full sentences, in the words people use when they talk, the way you would explain it to a colleague. No strings of nouns, no invented terms, no slogans.
- It says what is done differently because of it. Where the reason is not obvious, it says that too: what goes wrong otherwise.
- As long as it takes to be understood, and no longer. There is no word limit.

Not "Reasons before requests", but "Do not start by making what was asked for. Keep asking why it is needed until the real reason behind the request is found."

### 5. Confirm in one go

Show, in one message:
- the whys, from the request down to the Why, in two or three plain sentences;
- the whole 1-3-9 in full sentences, also when it takes more than a screen (the `Rule` line is for the agent; leave it out here). Say once that it is a draft, and mark `(guess)` only the lines you really doubt. These marks are for this message: the block in the instruction file has none, because PLAN.md section 1 says what is a guess;
- in depth, one line each: what the digging changed, and the other set of Whats that came close;
- last, because it needs an answer: what you are **least sure of**, the guess that the most depends on, with the easiest way to find out. What the other lines stand on is written down, not shown.

The user corrects it in one reply; offer at most one more round. Then write it down.

## When work conflicts with it

Check every piece of work against the block, silently. When it fits, say nothing.

Stop and ask when the work goes against a How, gives up a What, puts the Why further away, spends real effort on something that serves no What, or would need a fourth What or a tenth How. Do not stop for questions, small routine steps, or things the principle says nothing about. When small things that serve no What pile up, say so once, in one line at the end of a reply.

First look at what the line stands on (PLAN.md section 1; a How that is not named there stands on the reason in its own line and on its What), and at whether the request is a real need or just the usual way. It still holds: recommend keeping the principle. It has fallen, or was only a habit: recommend changing the line. Nobody has checked: say so, and recommend what is easiest to undo, with a small test.

Then ask, briefly, even if the user asked for this very thing; they may not have seen the conflict. Once they have answered, do not ask about it again.

```
1-3-9 conflict
Why: <the Why>
Line: <the What or How it touches, quoted>
Conflict: <one sentence>
Stands on: <what the line stands on; still true, no longer true, or never checked>
1. Keep the principle: <how the work can change so that it fits, concretely>
2. Change the line: <the new wording>
3. Make a one-time exception
Recommended: <1, 2 or 3>, because <reason>
```

Write an exception down (date, line, what). A third exception to the same line means that it no longer holds: propose changing it.

## Change a line

1. Show the line with its neighbors (a How: its What and the other two Hows; a What: the Why and the other two Whats; the Why: the whole block).
2. Ask what changed: has its reason fallen, or is it just in the way today? If the reason holds, say so once, and suggest an easier way to follow the line, or an exception. The user decides.
3. Swap it, then look at what hangs on it. A How: does it still serve its What? A What: go through its three Hows, and ask whether the three Whats still reach the Why. The Why: the work gets a new foundation; show which lines still serve it and build the rest again.
4. To add something, the user says what it replaces, or two lines are merged. Never append.
5. Show the new block and write it only on the user's yes, even for wording. Raise the version (v2, v3), and write down the date, old → new, and the reason in the user's words.
6. If there are project documents, go through what hung on the old line: how it will be seen (PLAN.md section 1), its items (section 4), what study and design chose because of it, their tasks, finished ones too, and the purpose in OPERATE.md (O-1). A new Why or What: go back to `stages/define.md` step 3 and take again only what no longer fits; what still serves stays.
