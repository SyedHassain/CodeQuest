# 🚀 Kids Visual Coding Platform (Grades 3–8)

An interactive, offline-first, gamified web application designed to teach school students (Grades 3 to 8) computational thinking and programming fundamentals. Students progress from **100% mouse-driven visual block snapping** to **hybrid drag-and-drop with keyboard inputs**, complete with **real-time pseudo-code translation** and **debugging challenges**.

---

## ✨ Key Features

* **🎮 Gamified Saga Level Map:** Candy Crush / Angry Birds-inspired level progression across 16 progressive tasks with star ratings and lock/unlock mechanics.
* **🧩 Drag-and-Drop Block Workspace:** Scratch/Blockly-inspired puzzle blocks supporting sequential actions, nested loops (`Repeat`, `For`), conditionals (`If`, `If-Else`), and variables.
* **💻 Live Pseudo-Code Preview:** Real-time, syntax-indented pseudo-code generator that updates instantly as blocks are snapped or edited, with synchronized line-by-line highlighting during execution.
* **🐞 Interactive Debugging ("Bug Hunter") Mode:** Pre-loaded buggy code challenges that train students to read, trace, and fix broken logic.
* **🎬 Dual-Mode Execution Stage:** Visual grid canvas animations paired with an interactive Message Box simulator.
* **💾 Offline-First Save & Resume:** Built-in student login/profile management using browser `localStorage` JSON storage, plus `.json` Export/Import backup support for transferring progress across computers.
* **🏆 Completion Certificate:** Auto-generated, printable certificate displaying student details, earned stars, and **Bonus Champion Badges**.
* **🌐 Bilingual Guidance:** English instructions with optional Tamil hints for early learners.

---

## 📚 Curriculum Structure (16 Tasks)

| Track | Target Grades | Levels | Core Concepts Covered |
| :--- | :--- | :--- | :--- |
| **Track 1: Junior Explorer** | Grades 3–5 | Tasks 1 – 6 | Program Flow, Message Box Output, Sequencing, Directional Logic, Basic `Repeat` Loops, Pattern Recognition, Simple `If` Conditions. |
| **Track 2: Code Master** | Grades 6–8 | Tasks 7 – 12 | Variables, Keyboard Inputs, String Concatenation, `If-Else` Branching, `For` Loops, Nested Logic, PIN/Comparison Checks. |
| **Track 3: Advance & Bonus Arena** | Grades 3–8 (Bonus) | Tasks 13 – 16 | Debugging Broken Loops & Conditions, Compound `For` + `If-Else` Puzzles, Multi-Concept Grand Master Boss Challenge. |

---

## 🛠️ Tech Stack

* **Frontend:** Pure HTML5, CSS3, Vanilla JavaScript (ES6+)
* **Architecture:** Zero external frameworks or build tools required — runs 100% offline directly in any modern web browser.
* **Storage:** Structured JSON (`COURSE_DATA`) & browser `localStorage` (`kids_coding_users_db`).

---

## 📂 Project Structure

```text
├── index.html                        # Main application entry point
├── styles.css                        # Kid-friendly responsive UI & animations
├── app.js                            # Block engine, stage simulator, pseudo-code & state logic
├── course_curriculum.md              # Base 12-level curriculum specification
├── curriculum_updates.md             # Track 3 Bonus Arena & pseudo-code mapping rules
├── project_requirements.md           # Core Product Requirements Document (PRD)
├── project_requirements_upgrades.md  # v1.1 enhancement specifications
└── README.md                         # Project documentation
```

---

## 🚀 Getting Started (Run Locally / Offline)

1. **Clone or Download** this repository:
   ```bash
   git clone https://github.com/your-username/kids-visual-coding-platform.git
   ```
2. **Open the Application:**
   * Simply double-click `index.html` to open it in Chrome, Edge, Firefox, or Safari.
   * No internet connection, `npm install`, or local server setup is needed.
3. **Start Coding:**
   * Create a student profile (Name, Grade, Avatar), select an unlocked task on the adventure map, snap blocks together, and click **▶ Run Code**!

---

## 🗺️ Future Roadmap

* [ ] Cloud backend integration (Firebase / Node.js + Database) for multi-device classroom sync.
* [ ] Teacher dashboard to track class-wide progress and custom task creation.
* [ ] Text-to-Speech (TTS) audio narration in English and Tamil for younger learners.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
