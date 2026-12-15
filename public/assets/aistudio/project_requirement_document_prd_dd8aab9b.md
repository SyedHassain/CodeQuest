# Project Requirement Document (PRD): Kids Interactive Coding Platform

## 1. Document Purpose & Reference
This document defines the functional, technical, and UI/UX requirements for building an offline-first, web-based visual coding platform for students in **Grades 3 to 8**.

* **Curriculum Reference:** All learning modules, level scenarios, block mechanics, and educational outcomes MUST strictly follow the **12-Task Structure** defined in **`course_curriculum.md`**.

---

## 2. Technology Stack & Architecture
* **Frontend Core:** Pure **HTML5, CSS3, and Vanilla JavaScript (ES6+)** — zero external frameworks (no React/Angular/Node.js required) so the application runs natively in any modern browser, even 100% offline.
* **Data Architecture (JSON-First):**
  * **Static Course Data (`courseData.json` / JS Object):** Stores all 12 tasks, instructions (English + Tamil toggle), grid layouts, available blocks, hints, and validation rules.
  * **Temporary User Database (`localStorage` JSON Store):** Stores registered student profiles and progress in a structured JSON schema (`kids_coding_users_db`) designed to mirror a future REST API / SQL/NoSQL database schema for seamless backend migration later.

---

## 3. End-to-End Application Flow

### Phase 1: Onboarding, Login & Session Resume (Start Screen)
Because students will complete the 12 tasks across multiple sessions rather than in one sitting, the application must support persistent profiles:
1. **Returning Student Login:**
   * Display existing saved student profile cards (Avatar + Name + Grade + Progress %) on the welcome screen for 1-click resume, OR allow typing their **Student Name** to load their saved progress automatically.
2. **New Student Registration:**
   * Inputs: **Student Name** (required), **Grade** (Dropdown: Grade 3 to Grade 8), and **Avatar Selection** (4–6 friendly icons).
   * Auto-assigns starting track based on grade (Grades 3–5 → Track 1; Grades 6–8 → Track 2), while keeping all levels accessible in sequence.
3. **Portable Backup (JSON Export/Import):**
   * Provide discreet **"Save Backup (.json)"** and **"Load Backup"** buttons so students can transfer progress between school and home computers before a cloud database is added.

### Phase 2: Gamified Level Map (Saga / Candy Crush Style)
* **Visual Layout:** A colorful, winding adventure map displaying nodes **1 through 12**, divided visually into **Zone 1: Junior Explorer (1–6)** and **Zone 2: Code Master (7–12)**.
* **State & Locking Rules:**
  * **Completed Levels:** Highlighted in green/gold with earned stars (1–3 stars based on optimal block usage) and replayable anytime.
  * **Current Unlocked Level:** Pulsing/glowing animation indicating "Play Next".
  * **Locked Levels:** Greyed out with a padlock icon; clicking triggers a gentle shake animation and tooltip (*"Complete previous level to unlock!"*).
* **Top Navigation Bar:** Displays Student Avatar, Name, Total Stars, Track Filter, and a **"Switch Student / Logout"** button.

### Phase 3: Interactive Coding Workspace (3-Panel Split Screen)
Clicking an unlocked level opens the coding studio:
1. **Left Panel — Mission Brief & Guided Clues:**
   * Displays Task Title, Scenario Story, and Goal (with a **Tamil / English** language toggle).
   * **Guided Tutorial Mode (Tasks 1–3):** Includes a *"Show Step-by-Step Hint"* button and visual ghost-block outlines showing where to drag blocks.
2. **Center Panel — Block Toolbox & Workspace:**
   * **Toolbox:** Color-coded Scratch/Blockly-style puzzle blocks categorized by type:
     * *Events:* `Start`
     * *Actions:* `Move Forward`, `Turn Left`, `Turn Right`, `Jump Over`, `Collect Item`, `Show Message Box [text]`
     * *Control:* `Repeat [N] Times`, `For i = 1 to [N]`
     * *Logic & Variables:* `If [Condition] Then`, `If [Condition] Then ... Else`, `Set [var] = [value]`
   * **Assembly Canvas:** Supports drag-and-drop snapping, reordering, nested blocks (placing blocks *inside* `Repeat`, `For`, or `If` C-shaped brackets), inline keyboard text/number inputs (Tasks 7–12), block deletion, and a **"Reset Code"** button.
3. **Right Panel — Live Execution Stage & Simulator:**
   * **Dual-Mode Stage:**
     * *Grid Canvas Mode:* Renders the character, walls/rocks, collectibles, and target star with smooth step-by-step CSS/Canvas animations.
     * *Message Box Simulator:* Renders a styled, interactive digital screen/pop-up modal whenever `Show Message Box` executes.
   * **Execution Controls:** Prominent **"▶ Run Code"** button (highlights each active block in yellow as it executes at ~500ms intervals) and **"↺ Reset Stage"** button.

### Phase 4: Task Validation, Victory & Course Closing
* **Success State:** When the student's code meets the task goal, trigger a celebratory confetti animation, award stars, save progress immediately to the JSON store, and show a **"Next Task →"** modal.
* **Failure / Debugging State:** If the character hits an obstacle or the output doesn't match, show a friendly, constructive tip (e.g., *"Almost there! Your character stopped 1 step short."*) without penalizing the student.
* **Course Completion (Closing Screen — After Task 12):**
  * Unlock a celebratory **"Junior Programmer Certificate"** displaying the student's Name, Grade, Total Stars, and completion date, with a **"Print / Save Certificate"** option and **"Play Again / Practice Mode"** toggle.

---

## 4. Temporary JSON Database Schema (Future-Ready)
To ensure easy migration to a backend database (Firebase / Node.js + MongoDB/PostgreSQL) later, structure `localStorage` data strictly as follows:

```json
{
  "users": [
    {
      "userId": "stu_17000001",
      "name": "Aarav",
      "grade": 5,
      "avatar": "astronaut",
      "createdAt": "2026-12-15T10:00:00Z",
      "lastActive": "2026-12-15T10:30:00Z",
      "progress": {
        "unlockedLevel": 4,
        "totalStars": 8,
        "completedLevels": {
          "1": { "stars": 3, "savedBlocks": [] },
          "2": { "stars": 3, "savedBlocks": [] },
          "3": { "stars": 2, "savedBlocks": [] }
        }
      }
    }
  ]
}
```

---

## 5. Non-Functional & UI/UX Requirements
* **Child-Friendly Design:** High-contrast vibrant colors, rounded corners (`12px–16px`), large clickable targets for easy mouse control, and readable sans-serif fonts.
* **Responsiveness:** Optimized for desktop/laptop monitors (1024px+) and tablets (768px+) with both mouse and touch drag-and-drop support.
* **Zero External Dependencies:** Must function seamlessly when opened directly via `index.html` or hosted on static hosting without internet access.