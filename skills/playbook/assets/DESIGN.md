---
id: <26 letters and digits, made once (a ULID; without a tool: date-time plus random capitals and digits). Never change it when moving or copying>
title: <project name> DESIGN
---
# <project name>: design

> How it works, seen from outside. Files and functions are decided when a task is built.

## 1. The whole
<A small diagram or list: the parts, what goes from one to the next, which outside services are used.>

- **Where outside input comes in, where secrets are kept, who may do what:** <only when the protection level is high>

## 2. Shared rules
What more than one task relies on. Whoever builds one part finds here exactly what the other parts expect. A change here means telling every task that uses it.

| Name | Exactly what | Used by |
| --- | --- | --- |
| <e.g. sales table> | <columns, types, units, an example row> | T-02, T-03, T-05 |

## 3. Item by item
### R-01 <name>
- **How it is used:** <steps, screens>
- **Goes in / comes out:**
- **Rules and exceptions:** <also: empty, wrong or repeated input>
- **What is stored, and for how long:**
- **How it is checked:** <command, or what a person looks at>
