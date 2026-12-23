---
id: <ULID, 26 characters, made at creation (without a tool: date-time plus random uppercase letters and digits, 26 characters). Never change it when moving or copying>
title: <project name> DESIGN
---
# <project name> DESIGN

> Write down to behavior level only. File- and function-level implementation is decided when that item is built. Write the content in the user's language.

## 1. Architecture
- Major parts and connections (diagram or list):
- Data flow:
- Technologies and external services used:
- Trust boundaries (only when the PLAN.md section 0 security level is "high"): where external input enters, where secrets live, who can do what
- The run, full check and single test commands live in the project instruction file (AGENTS.md etc.).

## 2. Feature design

### R-01 <name>
- Who uses it and when (usage flow, screens):
- Input and output:
- Rules and exceptions:
- Stored data:
- How the completion criteria are checked (verification method):
- Human check: no

## 3. Changes
| Date | What changed | Related R-number |
| --- | --- | --- |

## 4. Operations and lifecycle
> Only when PLAN.md section 0 operations is "ongoing". One O-number row per thing that goes stale over time. Check results go to 'Operations check' in PROGRESS.md.

| O-number | What | Kind | Stale signal (how we notice) | Check cycle | How to update and who approves |
| --- | --- | --- | --- | --- | --- |
| O-1 | The purpose: the root needs (N) still exist and this still solves them | purpose | <e.g. nobody used it this month; the user solves it another way> | <monthly> | <new milestone from define, or end it; the user decides> |
| O-2 | <e.g. the 10 tracked stocks> | external standard | <e.g. a stock drops out of the top 30 by trading value> | <monthly> | <draft a candidate list; a human approves> |

Kind: purpose / system (end of support and vulnerabilities of dependencies, runtimes, external APIs, models) / data (create → keep → update → retention limit → delete, backup and restore) / external standard (lists, thresholds, prices, laws that stop matching over time)

- Signals that it is running and where alerts go (health check, errors, when the data was last updated):
- Keep external standard values (lists, thresholds, prices) out of code and tests, as settings or data, so an update is not a code change and tests do not depend on live data.
- Owner:
- When operations end (how end of support is announced, data deletion, what cannot be undone):
