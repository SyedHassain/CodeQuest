# Project Requirements Upgrades (v1.1 Enhancement Specification)

## 1. Document Purpose & Base References
This document specifies incremental upgrades to be applied on top of the existing application built from **`course_curriculum.md`** and **`project_requirements.md`**.
* **Preserve Existing Features:** Keep the current branding, logo, student login/resume flow (`localStorage`), JSON export/import backup, Candy Crush/Saga level map, and all 12 existing tasks intact.
* **Integrate New Curriculum:** Incorporate **Track 3: Advance & Bonus Arena (Tasks 13–16)** from **`curriculum_updates.md`**.

---

## 2. Upgrade Feature 1: Real-Time Live Pseudo-Code Panel
### Functional Requirements
1. **Placement & Visibility:**
   * Add a sleek, collapsible **"Live Pseudo-Code"** panel directly below the Block Assembly Workspace (or as a split bottom drawer inside the center coding panel) with a **"Show / Hide Code"** toggle button.
2. **Instant Reactive Updates:**
   * Whenever a student **drags, drops, reorders, nests, deletes, or types inside** any block, the Live Pseudo-Code panel must immediately re-render the corresponding structured pseudo-code using the exact syntax rules defined in **`curriculum_updates.md` (Section 3)**.
   * Proper **2-space indentation** must automatically apply for blocks nested inside `Repeat`, `For`, `If`, and `Else` blocks.
3. **Active Line Highlighting During Execution:**
   * When the student clicks **"▶ Run Code"**, as each visual block highlights in yellow during step-by-step execution, highlight the **matching line of pseudo-code** simultaneously so the student sees line-by-line code execution in action.
4. **Read-Only Copy Option:**
   * Include a small **"Copy Code"** button so students or teachers can copy the generated pseudo-code.

---

## 3. Upgrade Feature 2: Track 3 — Advance & Bonus Arena (Tasks 13–16)
### Map & Progression Updates
1. **Level Map Expansion:**
   * Extend the winding Saga Level Map to include **Zone 3: Advance & Bonus Arena (Levels 13–16)** styled with a distinct **Gold / Purple "Bonus Star"** badge theme.
   * **Unlock Rule:** Levels 13–16 unlock progressively after completing Level 6 (Track 1) or Level 12 (Track 2)—or can be unlocked via a **"Bonus Arena"** tab/filter on the map so advanced students can jump in once they finish their track.
2. **Pre-Loaded Buggy Code Support (For Debug Tasks 13 & 14):**
   * Extend the `COURSE_DATA` JSON schema to support an optional `initialBlocks: [...]` array per level.
   * When a student opens **Task 13** or **Task 14**, the workspace automatically loads pre-snapped buggy blocks along with a **"Reset to Initial Buggy Code"** button (in addition to "Clear All") so they can practice debugging safely.
3. **Bonus Rewards & Certificate Upgrade:**
   * Completing Bonus Tasks awards **Bonus Gold Stars** tracked in the `localStorage` JSON user profile (`bonusStars` / `completedLevels["13".."16"]`).
   * If a student completes any Bonus Level, display a **"★ Bonus Champion Badge"** on their final completion certificate.

---

## 4. Updated JSON Schema Extensions (`COURSE_DATA` & `localStorage`)
* **`COURSE_DATA` Level Object Addition:**
  ```json
  {
    "id": 13,
    "track": "bonus",
    "isBonus": true,
    "isDebugTask": true,
    "title": "Bug Hunter: Broken Loop",
    "initialBlocks": [
      { "type": "start" },
      { "type": "repeat", "count": 3, "children": [{ "type": "move_forward" }] }
    ]
  }
  ```
* **Backward Compatibility:** Existing saved student profiles in `localStorage` must seamlessly load without errors and automatically recognize the new Levels 13–16.