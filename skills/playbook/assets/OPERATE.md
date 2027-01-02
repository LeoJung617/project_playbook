---
id: <26 letters and digits, made once (a ULID; without a tool: date-time plus random capitals and digits). Never change it when moving or copying>
title: <project name> OPERATE
---
# <project name>: operate

> How this stays right after release: what guards itself, and the little that someone has to look at. This page is all that a check round needs, for a person or for an agent on a schedule.
> One round: look at O-1 first; if it is no longer needed or no longer does its job, stop and tell the owner. Then look at every row that is due. Do what the row says, as far as section 1 allows; propose the rest. Something is broken: first go back to what worked (section 3), then look for the cause. Correct or remove what no longer fits; do not add something around it. The same thing found twice: propose a guard for it. Write one row in section 4 and, in section 2, the next date of every row you looked at. Save both where the next round finds them (commit; push too if this round runs on a fetched copy). Tell the owner, also when nothing changed or the round could not be done.

## 1. Check rounds
- **Owner:**
- **How often a round starts:** <only as often as the rows without a guard need, e.g. every three months>
- **How a round starts:** <scheduled run / calendar entry>. For the scheduler: "In <project folder or address>, read <path>/OPERATE.md and do the check round that is due."
- **Allowed without asking:** <e.g. look, log, draft a change> · **needs a yes from:** <name>
- **Where the report goes:**
- **Limit for one round:** <time, turns or cost>

## 2. What to watch
| No. | What | For | Sign that it is no longer right | Guard: what refuses it, corrects it, tells whom, or stops it unless renewed | What no guard catches: how to look, how often, next on (or "no set day") | What to do then |
| --- | --- | --- | --- | --- | --- | --- |
| O-1 | The purpose: <the Why>. Is it still needed, and does this still do it? | Why | <e.g. nobody opened it for a month> | <e.g. it writes to the owner after a month without use> | <every three months, next on: date> | start again from the why, or end it (section 5); the owner decides |
| O-2 | <e.g. the product list> | R-02 | <e.g. a sale with an unknown product> | <e.g. shows it at the top of the page and asks for the name> | - | <what to change and where; who says yes> |

What usually goes stale: libraries, outside services and models · stored data, backups · lists, prices, limits, laws · in code, tests that fail only sometimes and parts nobody uses

## 3. How to
### <e.g. go back to the previous version>
- **When:** · **Needed for it:** <tools, permissions>
- **Steps:**
- **It worked if:** · **If not:** <what to do, whom to tell>

## 4. Log
| Date | Looked at | Found | Done |
| --- | --- | --- | --- |

## 5. When it ends
- **End it when:** · **who is told, and how:**
- **Data:** <what is kept, what is deleted, when>
- **Switch off:** <scheduled runs, keys, services> · **cannot be undone:**
