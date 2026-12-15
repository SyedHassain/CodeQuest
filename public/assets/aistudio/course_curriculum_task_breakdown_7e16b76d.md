# Kids Visual Coding Platform — Course Curriculum (Grades 3 to 8)

## 1. Curriculum Overview
This curriculum is designed to introduce school students (ages 8–14) to computational thinking and programming fundamentals through gamified, puzzle-based tasks. The course progresses smoothly from **100% mouse-driven visual block snapping** to **hybrid drag-and-drop with keyboard input**.

* **Total Levels:** 12 Progressive Tasks
* **Track 1 (Levels 1–6): Junior Explorer** — Targeted at Grades 3–5 (Focus: Sequencing, Loops, Basic Conditions, Visual Clues).
* **Track 2 (Levels 7–12): Code Master** — Targeted at Grades 6–8 (Focus: Variables, Keyboard Inputs, If-Else Branching, For Loops, Combined Logic).

---

## 2. Track 1: Junior Explorer (Grades 3–5)

### Task 1: First Greeting (Hello World) — *[Guided Tutorial]*
* **Scenario:** A friendly mascot welcomes the student to the coding world and asks them to display a greeting message on the screen.
* **Student Action:** Drag the `Start` block and snap the `Show Message Box ["Hello World!"]` block underneath it, following an animated hand/glow guide. Click **Run**.
* **Learning Outcome:** Understanding program entry points (`Start`), sequential execution, and visual output (`Message Box`).
* **Motive:** Eliminate fear of coding and familiarize young learners with mouse drag-and-drop mechanics.

### Task 2: Find the Path (Step-by-Step) — *[Guided Tutorial]*
* **Scenario:** The character stands on a 1D grid path, 3 tiles away from a glowing star.
* **Student Action:** Snap three `Move Forward` blocks in sequence under `Start` to reach the star.
* **Learning Outcome:** **Sequencing** — realizing that computers execute instructions strictly in the exact order given.
* **Motive:** Build foundational spatial awareness and step-by-step planning.

### Task 3: Turn & Reach — *[With Optional Hint]*
* **Scenario:** The star is placed around an L-shaped corner on a 5x5 grid.
* **Student Action:** Combine `Move Forward` (x2), `Turn Right`, and `Move Forward` (x2) to navigate the corner.
* **Learning Outcome:** **Directional Logic & Debugging** — visualizing orientation from the character's perspective.
* **Motive:** Encourage trial-and-error debugging when the character turns the wrong way.

### Task 4: Smart Shortcut (Basic Repeat Loop)
* **Scenario:** The character needs to walk 6 tiles straight ahead, but the toolbox limits `Move Forward` blocks to just 1!
* **Student Action:** Drag a `Repeat [6] Times` loop block and place a single `Move Forward` block inside it.
* **Learning Outcome:** **Basic Loops (Iteration)** — automating repetitive actions cleanly.
* **Motive:** Teach efficiency (DRY — Don't Repeat Yourself) by showing why loops are better than repeating blocks manually.

### Task 5: Staircase Climb (Pattern Recognition)
* **Scenario:** A staircase-shaped path leads up to a treasure chest.
* **Student Action:** Identify the repeating step pattern (`Move Forward` → `Turn Left` → `Move Forward` → `Turn Right`) and wrap it inside a `Repeat [3] Times` block.
* **Learning Outcome:** **Pattern Recognition inside Loops** — grouping multi-step patterns.
* **Motive:** Develop analytical thinking by breaking a complex path into a repeatable mini-routine.

### Task 6: The Rock Obstacle (Simple If Condition)
* **Scenario:** A boulder blocks a random tile on the path to the goal.
* **Student Action:** Inside a `Repeat` loop, place `If [Path Blocked] Then [Jump Over]`, followed by `Move Forward`.
* **Learning Outcome:** **Conditional Execution (`If`)** — making decisions dynamically based on environment state.
* **Motive:** Bridge the gap between static movement and intelligent, reactive programs.

---

## 3. Track 2: Code Master (Grades 6–8)

### Task 7: Digital Name Badge (Variables & Keyboard Input)
* **Scenario:** The space station gate requires the cadet's custom name badge before opening.
* **Student Action:** Drag `Set Variable [studentName] = [____]`, click the input box to **type their own name via keyboard**, and connect `Show Message Box ["Welcome, " + studentName]`.
* **Learning Outcome:** **Variables & String Concatenation** — storing user data and transitioning to keyboard usage.
* **Motive:** Introduce keyboard interaction smoothly while giving students personalized ownership of the output.

### Task 8: Age Gatekeeper (If-Else Decision)
* **Scenario:** A theme park ride checks a rider's height/age value (`score = 12`).
* **Student Action:** Configure an `If [score > 10] Then` block to show `"Access Granted"` in a Message Box, and `Else` to show `"Try Junior Ride"`.
* **Learning Outcome:** **Two-Way Branching (`If-Else`)** — handling both `True` and `False` outcomes.
* **Motive:** Strengthen logical reasoning by accounting for alternative scenarios.

### Task 9: Magic Number Counter (`For` Loop)
* **Scenario:** A rocket launch countdown/count-up display needs to show numbers from 1 to 5.
* **Student Action:** Drag `For i = 1 to [__]`, type `5` using the keyboard, and place `Show Message Box [i]` inside the loop.
* **Learning Outcome:** **Counter-Controlled Loops (`For Loop`)** and understanding loop iterator variables (`i`).
* **Motive:** Demystify how traditional text-based loops count and iterate automatically.

### Task 10: Orchard Harvest (Loop + Condition)
* **Scenario:** Walk across an 8-tile orchard where apples appear randomly on certain tiles.
* **Student Action:** Combine a `For i = 1 to 8` loop with `Move Forward` and `If [Apple Here] Then [Collect Apple]`.
* **Learning Outcome:** **Nested Control Structures** — combining iteration with conditional checks.
* **Motive:** Simulate real-world automation tasks (scanning and filtering items).

### Task 11: Secret Vault PIN (Comparison Logic)
* **Scenario:** Unlock a digital vault by validating a secret passcode (`"2026"`).
* **Student Action:** Set `inputPIN` using keyboard input, check `If [inputPIN == "2026"]`, and display `"Vault Unlocked!"` or `"Wrong PIN!"` via Message Boxes.
* **Learning Outcome:** **Equality Comparison (`==`) & Authentication Logic**.
* **Motive:** Connect coding concepts to everyday apps like phone lock screens and logins.

### Task 12: Master Explorer Finale (Capstone Challenge)
* **Scenario:** Navigate a guarded maze, collect 3 energy crystals, and trigger a victory Message Box upon reaching the portal.
* **Student Action:** Independently combine `For/Repeat Loops`, `If-Else` obstacle/item checks, and custom `Message Box` outputs without guided hints.
* **Learning Outcome:** **Holistic Problem Solving & Algorithm Design**.
* **Motive:** Build confidence and validate mastery across all 12 levels, unlocking the downloadable/printable completion certificate.