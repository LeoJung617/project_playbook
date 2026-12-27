---
id: <26 letters and digits, made once (a ULID; without a tool: date-time plus random capitals and digits). Never change it when moving or copying>
title: <project name> DESIGN
---
# <project name>: design

> How it works, seen from outside. Files and functions are decided when a task is built.

## 1. The whole
<The picture: people and outside things at the edge, the parts in between, on every arrow what goes across. For example:>

```
shops ──sales files──▶ [reading] ──sales lines──▶ [sales table] ──totals──▶ [report] ──▶ shop owner
                                                       ▲                                     │
                                                 [product list] ◀──── names a new product ───┘
```

| Part | Its one job | Gets, from where | Hands on, to where | Must not; who alone may change it | For which What |
| --- | --- | --- | --- | --- | --- |
| <e.g. reading> | <turns each shop's file into the same kind of line> | <sales files, from the shops> | <sales lines, to the sales table> | <never drops a line in silence> | 1, 2 |

- **One run through it:** <R-01 step by step: what sets it off, which part does what and hands on what, what the person sees>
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
- **How it is used:** <steps, screens>
- **Goes in / comes out:** <with one real example>
- **Rules and exceptions:** <also: empty, wrong or repeated input>
- **What is stored, and for how long:** <delete if nothing is>
