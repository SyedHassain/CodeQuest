# Curriculum Updates — Track 3: Advance & Bonus Arena + Pseudo-Code Mapping

## 1. Purpose of This Update
This document extends the base 12-level curriculum defined in **`course_curriculum.md`** (Tasks 1–12). Keep all existing Tracks (`Track 1: Junior Explorer` and `Track 2: Code Master`) intact, and append **Track 3: Advance & Bonus Arena (Tasks 13–16)** along with **Pseudo-Code Educational Mappings** across all tasks.

---

## 2. Track 3: Advance & Bonus Arena (Bonus Tasks 13–16)
* **Target Audience:** Students who complete Track 1 or Track 2, or curious learners ready for extra challenges (Grades 3–8).
* **Theme & Motive:** Gamified "Bonus / Boss Challenges" featuring **Debugging (Fix the Bug)** and **Multi-Concept Logic Puzzles** to bridge visual blocks with real programming logic.

### Task 13: Bug Hunter — Broken Loop (Debug Challenge) — *[Bonus Level 1]*
* **Scenario:** A junior coder tried to make the robot walk 5 steps to the crystal, but the robot stops too early! Pre-loaded broken blocks (`Repeat [3] Times` -> `Move Forward`) are already in the workspace.
* **Student Action:** Identify the bug in the pre-loaded blocks, click the number field, and fix it to `5` (or adjust blocks) so the robot reaches the goal.
* **Learning Outcome:** **Debugging & Code Reading** — reading existing logic and fixing errors rather than starting from scratch.
* **Motive:** Build confidence in troubleshooting, a core skill for real-world programmers.

### Task 14: Bug Hunter — Wrong Turn & Condition (Debug Challenge) — *[Bonus Level 2]*
* **Scenario:** The robot keeps bumping into a laser barrier because the `If` condition or turn direction in the pre-loaded code is wrong (`Turn Left` instead of `Turn Right`).
* **Student Action:** Run the buggy code first to observe what goes wrong, then swap/fix the faulty block inside the `If` statement.
* **Learning Outcome:** **Trace Execution & Logical Debugging** — connecting visual failure to the exact faulty line of code.
* **Motive:** Teach systematic problem-solving through observation and correction.

### Task 15: Smart Collector Combo (Nested Loop + If-Else) — *[Bonus Level 3]*
* **Scenario:** A 6-tile space bridge has either **Energy Gems** or **Meteor Rocks** on every tile.
* **Student Action:** Use a `For i = 1 to 6` loop containing `Move Forward` and an `If [Gem Here] Then [Collect] Else [Jump Over]` block.
* **Learning Outcome:** **Compound Control Flow** — handling multiple dynamic possibilities inside an iteration loop.
* **Motive:** Challenge students to combine loops and two-way branching cleanly in minimal blocks.

### Task 16: Grand Master Boss Challenge (Final Bonus Arena) — *[Bonus Level 4]*
* **Scenario:** Unlock the Master Vault by combining a PIN check (`If [code == "999"]`), a `For` loop patrol, and displaying a custom victory Message Box with the student's name/score.
* **Student Action:** Build the complete multi-step solution independently with zero guided hints.
* **Learning Outcome:** **Full-Stack Logical Synthesis** — variables, comparison, loops, conditionals, and output working together.
* **Motive:** Provide a rewarding "Final Boss" victory milestone and award a special **"Gold Bonus Badge"** on their completion certificate.

---

## 3. Pseudo-Code Translation Standard (For All Tasks 1–16)
Every visual block placed in the workspace must translate in real time into clean, readable, beginner-friendly pseudo-code so students naturally learn syntax structure:

| Visual Block | Live Pseudo-Code Output |
| :--- | :--- |
| `Start` | `BEGIN PROGRAM` |
| `Move Forward` | `moveForward();` |
| `Turn Left` / `Turn Right` | `turnLeft();` / `turnRight();` |
| `Jump Over` / `Collect Item` | `jumpOver();` / `collectItem();` |
| `Show Message Box ["Hi"]` | `showMessage("Hi");` |
| `Set [name] = ["Aarav"]` | `LET name = "Aarav";` |
| `Repeat [4] Times { ... }` | `REPEAT 4 TIMES {` <br> `&nbsp;&nbsp;// inner blocks` <br> `}` |
| `For i = 1 to [5] { ... }` | `FOR (i = 1; i <= 5; i++) {` <br> `&nbsp;&nbsp;// inner blocks` <br> `}` |
| `If [Condition] Then { ... }` | `IF (condition) {` <br> `&nbsp;&nbsp;// true branch` <br> `}` |
| `If [Condition] Then { ... } Else { ... }` | `IF (condition) {` <br> `&nbsp;&nbsp;// true branch` <br> `} ELSE {` <br> `&nbsp;&nbsp;// false branch` <br> `}` |