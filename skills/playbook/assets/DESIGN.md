---
id: <26 letters and digits, made once (a ULID; without a tool: date-time plus random capitals and digits). Never change it when moving or copying>
title: <project name> DESIGN
---
# <project name>: design

> How it works, seen from outside. Files and functions are decided when a task is built.

## 1. The whole
<The picture: people and outside things at the edge, the parts in between, on every arrow what goes across. One arrow in a line. More than about four parts in a row: group them with `subgraph X["name"]` ... `end`. For example:>

```mermaid
flowchart LR
  SHOPS(["shops"]) -->|sales files| P1["P-1 reading<br/>makes every file the same kind of line"]
  P1 -->|sales lines| P2[("P-2 sales table<br/>keeps every line once")]
  P3["P-3 product list<br/>knows every product"] -->|names| P2
  P2 -->|totals| P4["P-4 report<br/>shows what to order"]
  P4 -->|one page| OWNER(["shop owner"]):::me
  OWNER -->|names a new product| P3
  classDef me fill:#e6f5c8,stroke:#00463c
  classDef todo stroke-dasharray:5 4
```

`:::me` marks where the user meets it, `:::todo` what is not there yet.

| No. | Part | Its one job | Gets, from where | Hands on, to where | Must not; who alone may change it | For |
| --- | --- | --- | --- | --- | --- | --- |
| P-1 | <e.g. reading> | <turns each shop's file into the same kind of line> | <sales files, from the shops> | <sales lines, to P-2 sales table> | <never drops a line in silence> | R-01, R-02 |

### F-1 <what the user does, e.g. She looks at last week> (R-01)
1. <who>: <what sets it off>
2. <part>: <what it does and hands on>
3. <who>: <what they see and decide> <(not yet), as long as the step is not there>

(one numbered flow for each way people use it, with its items in the brackets)

- **If a part fails:** <what the others do, and who hears of it>
- **Outside things used:** <services, files, tools; what happens without them>
- **Where outside input comes in, where secrets are kept, who may do what, what someone could be after, what we do not protect against and why:** <only with extra care, PLAN.md section 2>

## 2. Shared rules
What goes across the lines of the picture, and anything else more than one task relies on. Whoever builds one part finds here exactly what the other parts expect. A change here means telling every task that uses it.

| Name | Exactly what | Used by |
| --- | --- | --- |
| <e.g. sales table> | <columns, types, units, an example row> | T-02, T-03, T-05 |

## 3. Item by item
### R-01 <name>
- **How it is used:** <F-1; what its screens show>
- **Goes in / comes out:** <with one real example>
- **Rules and exceptions:** <also: empty, wrong or repeated input>
- **What is stored, and for how long:** <delete if nothing is>
