# Define (PLAN.md sections 0-2)

The project documents folder is where the 'Project documents' line of the project instruction file points. If there is none, use `docs/project/` and add that line.

1. If the folder has no PLAN.md, copy `assets/PLAN.md` from this skill folder and give it a new front-matter id. If it exists, read it.
2. Section 0 Overview: draft it yourself first from what the user has already said and what you can see (repository, files), and ask open questions only for the four things you cannot infer: the purpose (one sentence), the final deliverable, the deadline, and what must be protected (what hurts if it leaks). Draft the rest, each marked `(inferred)`: who it is for (readers, for writing and content), start date, the security level (standard / high; high if it handles money, personal data or a live system), relevant laws and terms and the target region, operations (one-off / ongoing: who runs it, until when), the glossary (words that mean something specific in this project, one meaning each; 'none' if nothing) and milestones (milestone, target date, what can be seen when it is done). Also ask, not infer, whether they want a cost and benefit check (recommend yes when money is spent or earned, or the work takes weeks or more; no for a personal or one-off small piece). Show the whole drafted section 0 as one table and let the user correct it in one reply.
3. Section 1: ask for expectations and current difficulties. Turn each expectation into an observable sentence and confirm it. Note the quality needs that apply (speed, accessibility, devices and browsers, languages), or 'none'. Turn the difficulties and what could go wrong (technology, time, people, outside parties, laws) into the risk table: likelihood, impact, response and the signal that it is happening. Three to five rows are enough; 'none' is not an answer for work that spans several sessions.
4. Section 2: find root needs by going back "why did this need arise?" two or three times. Draft the chain from what the user said and let them correct it in one go; ask live only for a step you cannot guess. Write them as N-1, N-2..., each with how it will show that it is solved, and decide what will not be done. Then go back to the final deliverable in section 0: would it solve these needs? If not, or if something simpler would, propose the change; the user decides.
5. Other questions: two to four at a time, multiple choice with a recommended option. Aim for no more than two rounds of confirmation per section. The user decides. Mark sentences the agent drafted with `(inferred)` at the end and remove the mark once the user confirms.
6. Write PLAN.md sections 0-2 and stop. Do not write solutions or the item list yet. Do not move on without root needs. Next: `/playbook study`, or the next stage of a custom selection.

## Common excuses

- "The request is already clear; skip the root needs." → A first request often names a solution. Asking why two or three times finds what it must really solve.
- "What to protect can be filled in later." → It decides how deep the security check goes. "none" is an answer; a blank is not.
- "I'll write the expectations myself to save the user's time." → Drafts are fine, but they stay marked (inferred) until the user confirms.

## Before you finish

- Section 0 Overview: purpose (one sentence), final deliverable, who it is for, start date and deadline, milestones (milestone, target date, what can be seen when it is done) are decided, and whether a cost and benefit check is wanted was asked. The glossary lists this project's words with one meaning each ('none' if nothing).
- Must protect: what this work handles that hurts if it leaks (secrets, personal data, money, live systems, visibility) and the security level (standard / high) are decided. If nothing, "none".
- Laws and terms: what applies to this work (personal data, copyright, sector rules, AI, etc.) and the target region are written. If nothing, "none".
- Operations: one-off, or kept running after delivery (who runs it, until when) is decided. If ongoing, design covers operations and lifecycle. If one-off, skip all operations fields.
- Section 1 Expectations and difficulties: expectations are observable sentences ('the list loads within 1 second'), and the quality needs that apply are written ('none' if nothing); the current difficulties are written, and the risk table has each risk's likelihood, impact, response and signal.
- Section 2 Root needs: 'why did this need arise?' was asked two or three times back, written as N-1, N-2... with how it will show that each is solved, the final deliverable was checked against them, and what will not be done is decided. Do not move to study without root needs.
- Only purpose, deliverable, deadline and what must be protected were asked as open questions; the rest was drafted, marked (inferred) and confirmed in one pass.
