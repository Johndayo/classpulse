# ClassPulse

**Track learning. Act early.**

**Live Demo:** https://classpulse-xi.vercel.app/  
**Repository:** https://github.com/johndayo/classpulse

---

## The Problem

Nigerian secondary schools record Continuous Assessment (CA) scores all term but rarely analyze them, so teachers and parents only discover a student is failing when report cards come out—too late to fix the gap.

## The Solution

ClassPulse is an early-warning and intervention platform for Nigerian secondary schools. It turns routine CA scores into clear, early signals so teachers and parents can spot declining students mid-term, see the exact topics they are struggling with, and track whether support actions actually work.

**The Intervention Loop:**  
`Track → Detect → Recommend → Act → Recheck`

---

## Key Features

* **Pulse Score (0–100):** A single academic health indicator based on recent scores, trend direction, weak topics, consistency, and post-intervention recovery.
* **Risk Classification:** Automatically groups students into four clear states: `On Track`, `Monitor`, `At Risk`, and `Critical Support Needed`.
* **Topic-Level Tracking:** Pinpoints weak topics (e.g., specific Mathematics, English, or Biology topics) instead of hiding them inside a broad subject average.
* **Intervention Follow-Up:** Teachers log concrete support actions with follow-up dates and record outcomes to verify if the student improved.
* **Plain-Language Parent View:** Gives parents a simple breakdown of their child's status, score trend, weak topics, and practical home support tips.

---

## Demo Guide

The live demo models **Bright Future College, Calabar** (2025/2026 Academic Session, 1st Term, SS2 Science — Mathematics, English, and Biology) with 12 students, 10 assessments, and 9 logged interventions.

**What to look for when testing:**
1. **Teacher Dashboard (`/teacher/dashboard`):** View class Pulse summary, flagged students, weak topics, and risk distribution.
2. **Student Profiles (`/teacher/student/:id`):**
   * **Joshua Ekanem:** Declining trend (63 → 58 → 55 → 44) with escalating interventions.
   * **Peace Archibong:** Improving after a logged intervention (recovery story).
   * **Kelvin Essien & Miriam Bassey:** Flagged as `Critical Support Needed`.
   * **Michael:** Declining with no intervention logged yet (ready for a live demo action).
   * **Daniel Effiong:** Consistently strong performer.
3. **Add Assessment (`/teacher/add-assessment`):** Enter a new assessment by subject, topic, date, and term.
4. **Parent Dashboard (`/parent/dashboard`):** Switch to Parent Access to view a child's status, weak topics, term comparison, and alerts.

---

## Tech Stack

* **Frontend:** React 18, TypeScript, Vite
* **Styling & UI:** Tailwind CSS, shadcn/ui
* **Data Visualization:** Recharts
* **Routing:** React Router
* **Testing:** Vitest
* **Deployment:** Vercel

> **Note on Current Prototype:** This MVP runs on structured mock data (`src/data/mockData.ts`) with rule-based summaries and visual demo sign-in. Backend persistence, real-time Pulse Score calculation, and parent-scoped authentication are next on the roadmap.

---

## AI & Development Tools Used

In accordance with hackathon guidelines, here are the tools used to build ClassPulse and what each was used for:

* **Lovable:** Used for rapid UI scaffolding, generating initial React/Tailwind/shadcn layouts, and iterating on the teacher and parent dashboard flows.
* **GitHub Copilot:** Used inside the code editor for TypeScript autocompletion, refactoring helper functions, writing mock data structures, and drafting Vitest unit tests.
* **GitHub:** Used for version control, team collaboration, branch management, and continuous deployment to Vercel.

---

## Team Members

* **Deborah Stephen**
* **James Ntui**
* **Iwuchukwu Chibuikem**
* **John Osu**

---

## Running Locally

```bash
# 1. Clone the repository
git clone [https://github.com/johndayo/classpulse.git](https://github.com/johndayo/classpulse.git)
cd classpulse

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Run unit tests
npm test
```

---

## Roadmap (Post-Hackathon)

1. **Dynamic Pulse Score Engine:** Compute Pulse Scores and risk levels dynamically from live CA entries with full unit test coverage.
2. **Backend & Authentication:** Add persistent database storage for sessions, terms, classes, assessments, and interventions, with parent accounts scoped strictly to their own child.
3. **Multi-Term Support:** Enable switching across 1st, 2nd, and 3rd Term and multiple academic sessions.
4. **Parent Notifications:** Add automated alerts (WhatsApp/SMS/email) whenever a student's risk level changes.
5. **AI-Powered Summaries:** Upgrade rule-based parent summaries and teacher recommendations to an LLM-backed engine.
