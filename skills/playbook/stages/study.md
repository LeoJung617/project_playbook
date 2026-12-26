# Study: which ways are already proven

Ends with STUDY.md. Proven ways come first, so that only what nobody has solved gets built new.

1. **List the questions** whose answers would change the design, usually three to six. The first is always the same: does something already do this, or would something simpler be enough? Then, from PLAN.md sections 1-3: how others have reached each What, whether what we are least sure of is true, what the laws and terms make us do, and, if the user wanted it, whether it is worth the cost.
2. **Look at several questions at the same time if you can.** They do not depend on each other and reading breaks nothing, so this is the safest work to spread over agents, one question each. It is faster and costs more tokens, so the user says yes to it with the define message. Give each agent the question, why it matters, what to bring back (step 3) and when to stop. An agent that goes on the web gets no private data.
3. **Go to the original.** Papers and measurements, services in use, open source (last release, license), official guides; for writing, published guides and good examples. Write down only what was read there, by you or by the agent you sent, with the link and the sentence it rests on. A summary, a search result or your own memory is a pointer, not a source.
4. **Grade and decide.** A tested (experiments, measurements) / B in real use (official documentation, several cases) / C weak (one report, or the original could not be opened). For each question: use as is, adapt, or build new, with one line for why and one for what speaks against it. For build new, also why nothing that exists fits.
5. **Laws and terms.** Read the current official text: in force since when, last changed, changes coming. Write what it makes us do (how long to keep data, consent, notices, labels) and the date you looked. Whether something is allowed is for a person to judge.
6. **Write STUDY.md** from `assets/STUDY.md`, section 1 first. A reader who stops there knows what was decided and why. Section 2 is only for answers that someone may doubt.
7. **Take the results back.** Go to the user at once when something that exists is enough, or when a finding knocks out what the 1-3-9 or the scope stands on (`principle.md`, 'Change a line'). Everything else, also what should be built new, waits for the design message.

Next: `stages/design.md`.

## Before you finish

- It is answered first whether something that exists, or something simpler, is enough.
- Every question that would change the design has an answer, or says that it is open and why.
- Every answer has a link to an original that was opened, a grade, and one line on what speaks against it.
- What should be built new has the reason why nothing that exists fits, and goes to the user with the design.
- Laws and terms were read in their current official text, with the date; what could not be opened is left for a person to check.
- Findings that shake the 1-3-9 or the scope were brought to the user.
