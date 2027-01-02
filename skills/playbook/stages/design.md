# Design: what the user gets, how it works, in what order

**Starts from:** the 1-3-9 in the instruction file, PLAN.md 1-3, STUDY.md 1-3.
**Leaves:** PLAN.md 4, DESIGN.md 1-3, PROGRESS.md 2, OPERATE.md 1-5 (only if it is kept running).

Everything here follows from what came before: the Whats become items, what study chose becomes the parts, the Hows become rules and limits, and the way the parts connect decides the order of the tasks. The user says yes before building starts.

## 1. Items: what the user gets

- An item (R) is something the user can see and check by itself: one feature, one article. Cut thin slices that work from end to end, not layers (data, server, screen).
- R-01 is the thinnest version that works from end to end and goes through the riskiest guess that making something can test, so that a wrong guess shows early. In a game that guess is usually that it is fun: R-01 is a small playable version, and a person plays it `(human check)`.
- *Done when* is a sentence that is simply true or false, best one that a command can settle. Where only a person can tell, add `(human check)`.
- Name the Whats it serves, and the study questions whose answers led to it (*Comes from*); an item added later says when and why. An item that serves none is left out, unless the user wants it anyway; a What without an item will not be reached.
- Priority: must / nice / later. *Later* means not in this milestone: it stays in the list and gets no tasks. A milestone is one flow up to its finish and release; a project can have several.
- If there is a deadline, set dates for the items, keep some time free before it, and show whether the musts alone fit. When time runs short, drop the nice ones before moving dates.
- Go through the risks again (PLAN.md section 3) and add what study brought up. What we do about each becomes something real: an item, a task, a guard, or "we accept it", said openly to the user. Write its number in the row.
- Fill in the lines on the release: how it reaches the people who use it, who says yes, how it is taken back, what to look at first.

## 2. How it works: DESIGN.md

From `assets/DESIGN.md`. Behavior only; how the code is built inside is decided when a task is made. For an existing codebase, first describe the code as it is.

*The whole* (section 1) comes first: one picture in which someone new sees all the parts, how they connect, and where people and the outside world come in. It holds for anything that is made of parts: a program, a game, a series of articles, a way of working.
- **Parts.** Each has one job that fits in a sentence, and is there for an item. What keeps things (a store, a list) and what does things are separate parts. Say also what a part must not do, or who alone may change what: that line keeps the parts from growing into each other. About three to eight; more than that, group them and draw a second picture for the group.
- **Connections.** Every line in the picture has a direction and says what goes across it, not just that two parts "are linked". A part without a line is not needed, or its line is missing.
- **Walk through it.** Write each way people use it as a user flow (F-1), numbered "who: what", from what sets it off to what the person sees, naming the part and what it hands on at each step. Start with R-01; then once with something going wrong halfway. Where you have to skip a step, the picture is not finished.
- **Hold it against the nine Hows.** Each shows somewhere: as a part, a limit, a shared rule or a check. If one does not, the design has lost it.
- Names that only insiders know get their plain meaning beside them, every time in the picture and the table.

*Shared rules* (section 2) is what goes across the lines, written out. It is what lets tasks be built apart and still fit together: the data shapes, names, interfaces, messages or tone of voice that more than one task relies on. Write them exactly.

Writing and other results without code need DESIGN.md only when several pieces share a structure or a style. A result with a single part needs no picture: one sentence says what goes in and what comes out.

## 3. Built to stay right: OPERATE.md

Only when the result is kept running. Draft it now, from `assets/OPERATE.md` (its dates and the way a round starts are filled in after release), because the thing has to be built so that it keeps to its purpose without anyone standing next to it.

- The watch list (O) is what can stop being right as time passes. A risk that is still there after release moves into it. O-1 is the purpose: is it still needed, does it still do its job? Then the parts it depends on (libraries, outside services, models), the data (how long it is kept, backup), and the outside world (lists, prices, limits, laws).
- Give every row a **guard**, the first of these that is possible: (1) it cannot go wrong, because the wrong thing is refused or corrects itself; (2) it says so itself, to the person who has to act, at the moment it happens, with what to do; (3) it stops or runs out by itself unless someone says it is still needed. Something that only runs when a person opens it cannot report that nobody uses it: that needs (2) at the next opening, or a set day. Only what no guard can catch is looked at on a set day, and as rarely as the harm allows; where the harm is small and shows by itself in use, the row says "no set day". A frequency the user chose changes only with their yes. If the result would stay right only as long as someone keeps watching it, change the design or tell the user before anything is built.
- A guard is part of the result: it belongs to an item or is a task of its own, with a check that trips it on purpose; that check stands in *Done when*.
- Build in what guards and check rounds need: values that change over time as settings or data, never in the code; something that shows it is running and when it last worked; a way back to the previous version; a backup, that can be restored, of whatever would be lost with one machine or account, the result itself included; the whole round started by one command or one prompt. What is missing becomes an item or a task.

## 4. Tasks: the same work, cut for agents

Items are cut so that people understand them; tasks (T) are cut so that agents do them well. An agent starts without memory, proves things by running them, and can work next to copies of itself.

**Cut**
- One task is what one agent can finish from a fresh start, with a check of its own. No check of its own: join it to its neighbor. Several areas at once, or the whole project needed in mind: split it.
- Name the result, not the activity: "orders from shop A arrive in the common table", not "work on the import". Say also where to look and what must hold, and leave the steps to whoever does it; a step belongs in the task only when it is a rule itself.
- Cut by content, not by role. Whoever makes a thing also writes its test or checks its facts; with one agent to write, one to test and one to fit it together, each loses what the others knew.
- When one task is enough for an item, leave it at one.

**Put in order**, starting from the picture in DESIGN.md section 1. A line between two parts means: settle first what goes across it; from then on both sides can be made at the same time, each against that agreement. Only where one side needs the other side itself, working, does it have to wait.
- *Needs*: the task it waits for and what it takes from it ("T-01: the sales table"). Only what it truly cannot start without: a file, a data shape, an answer. "We usually do this first" is not a need.
- What several tasks rely on is settled before they start, by one agent: in the first task, together with the thinnest version, or in a task of its own. The result goes into DESIGN.md section 2; an interface in code stays in the code, and section 2 points to it.
- What only the user can do is a task of its own, marked `(user)`. Accounts, keys, payments and photos come first, so that nothing waits for them later. A look that decides whether the rest makes sense (is it fun, is this the right tone) comes right after the thing it looks at, and what builds on that thing *needs* it. Work that a bad answer would not undo can go on beside it.
- *Touches*: every file, folder or outside thing the task may change. Before setup has chosen the tools, name an area for each part of the picture; setup turns it into folders.
- The last task is always the finish: the open reviews, purpose, safety, rehearsal, release. Without it in the flow, an agent stops when the last item is built.

**Find what can run at the same time**
- Two tasks can, when neither needs the other, their *Touches* do not overlap, and they share nothing that keeps state (one database, one account, one device). Files that a tool generates, such as a build result, belong to the joining task.
- A chain, where each step builds on the one before, stays with one agent. Passing it around makes the result worse, not faster.
- In each other's way only because they change the same file? Settle what they share first and give each its own file (one per shop, page or article).
- Is it worth it? Every extra agent first has to read itself in, and its work has to be joined. It pays when each part is clearly more work than that. When the parts are smaller, one agent makes them one after the other, and what runs at the same time is the study and the reviews. If the user wants them made together all the same, keep the parts few and large. More parts than may run at once is fine: the rest wait their turn.
- After a group that ran at the same time comes a task that joins it: bring the parts together, run the full check, look at the whole.
- For the riskiest open question, two or three throwaway tries at the same time can settle it faster than one long one. Keep the best, delete the rest.

**Check the flow.** Everything in a task's *Needs* stands to its left; no two tasks wait for each other; for every bracket you can say in one sentence why these do not disturb each other, and for every arrow what is handed over. Two tasks that merely could run together but gain nothing from it stay in a row.

Write into PROGRESS.md section 2 the flow in one line, `T-01 common table → (T-02 shop A · T-03 shop B · T-04 shop C) → T-05 join the shops → T-06 report → T-07 finish`, and the table. A chain can stand inside a bracket: `(T-02 → T-03 · T-04)`. Agents' tasks have no dates, because agents do not work by the calendar; items and `(user)` tasks can.

**Pace** is the user's choice, and can change at any time. If they already named one, follow it and say once what the other would give. Tell them what each would mean here; numbers only where you have something to base them on, and as a rough guess:
- *One at a time*: cheapest, and right when most of the work is a chain. This is the default.
- *Together, up to N*: faster where the flow has brackets, for roughly 3 to 10 times the tokens. More than three to five at once rarely helps. Tasks with a clear check can go to a cheaper model.

## 5. Show it and get a yes

One message in everyday words, a line or two for each; longer than a screen only because of the picture:
- what study found: the proven way, the way we would make it new, and which one we take and why;
- the whole in a small picture: the parts, each with its one job, and what goes from one to the next;
- the items, and whether the musts fit before the deadline;
- the flow ("first the common table, then the three shops at the same time, then the report") and why it is in this order, what makes it take as long as it does, and the pace: the one you recommend, and what the other one would give;
- what the user has to do, and when;
- how far you go on alone: a limit (time, turns or cost) and what makes you stop and ask. In Claude Code with this playbook's hooks, also that every edit of a committed test asks them first, which only they can switch off, by creating `.claude/allow-test-edits`;
- how it goes out and how it comes back;
- what setup will put where (`stages/setup.md`, first paragraph), so that one yes covers both.

Correct the documents by the answer, then go on.

Next: `stages/setup.md`; straight to `stages/build.md` only if setup was already done in this project.

## Before you finish

- Every item can be checked by the user, is done when a sentence is true, serves a What and says what it comes from; every What has an item.
- R-01 works from end to end and goes through the riskiest guess, and every risk points to an item, a task or a guard, or is openly accepted.
- DESIGN.md shows the whole in one picture: every part has one job, a limit and the items it is there for, every line says what goes across, and R-01 can be followed through it without a gap. It says how each item behaves, and what more than one task relies on is written exactly in its section 2.
- Every task has a result, its own check, what it needs and what it touches, and the flow follows from the needs: every arrow hands something over. Tasks in the same brackets need nothing from each other and touch nothing in common, and a joining task follows them.
- What only the user can do is in the flow as early as it can be done; the finish is its last task.
- If it is kept running: OPERATE.md has the purpose as O-1 and what will go stale, each with a guard or, where none is possible, a day to look, and with what to do then. Every guard is part of an item or a task of its own.
- The user said yes to the items, what is built new, the order and the pace.
