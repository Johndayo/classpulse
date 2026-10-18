# ClassPulse — Product and Architecture Overview

Tagline: Track learning. Act early.

## 1. What ClassPulse is
An early-warning and intervention platform for Nigerian secondary schools. It turns Continuous Assessment (CA) scores into early signals. Teachers and parents can then spot a student who is falling behind and act before end-of-term exams.

Problem: schools record CA scores but rarely analyse them. Struggling students are usually spotted only when report cards come out, which is too late to recover easily.

Core promise: spot academic decline early enough to do something about it.

Intervention loop:
```text
Track -> Detect -> Recommend -> Act -> Recheck
```

## 2. Users
- Teacher (primary): enters assessments and scores, watches class risk, opens student profiles, logs interventions.
- Parent (primary): sees their child's status in plain language, with a trend, weak topics and support tips.
- School Admin (later, not in the MVP).

## 3. Nigerian school structure
```text
School -> Academic Session (e.g. 2025/2026) -> Term (1st/2nd/3rd)
       -> Class (SS1-SS3) -> Subject -> Topic -> Assessment -> Student -> Score
```
Demo context: Bright Future College, Calabar; 2025/2026 session; 1st Term; SS2 Science; Mathematics, English and Biology.

## 4. Signature concepts
- Pulse Score (0-100): academic health, based on recent scores, trend direction, how many topics are weak, consistency and improvement after an intervention. In the current demo, each Pulse Score is a fixed number in the sample data; the app does not calculate it yet.
- Risk levels: On Track, Monitor, At Risk, Critical Support Needed.
- Topic tracking: performance by topic, not just by subject.
- Intervention follow-up: each support action has a follow-up date and a recorded result.

## 5. Screens (current routes)
| Route | Screen | Purpose |
|---|---|---|
| `/` | Teacher Login | Demo sign-in (no real accounts) |
| `/teacher/dashboard` | Overview | Pulse summary, flagged students, weak topics, class trend, risk mix |
| `/teacher/students` | Students | Class list with Pulse Score, risk level and trend |
| `/teacher/add-assessment` | New Assessment | Title, subject, topic, date, term, then a score-entry table |
| `/teacher/analytics` | Analytics | Class trend, weak topics, risk distribution, term comparison |
| `/teacher/student/:id` | Student Profile | Pulse Score, plain status line, 3 quick facts, trend chart with pass line, topic bars, test results, next steps, intervention history |
| `/teacher/interventions` | Interventions | Log and review support actions and their results |
| `/parent/login` | Parent Access | Demo child access |
| `/parent/dashboard` | My Child | Status, Pulse Score, trend, weak topics, summary, tips, term comparison, notification bell |

## 6. Demo data story (12 students)
- Joshua Ekanem: declining (term averages 63, 58, 55, then 44 this term). Support has been increased step by step.
- Peace Archibong: improving after an intervention (the success story).
- Daniel Effiong: consistently strong.
- Kelvin Essien and Miriam Bassey: Critical Support Needed.
- Michael: declining with no intervention logged yet, used to show a live action in the demo.
- Includes 10 assessments, per-student scores and about 9 interventions with results.

## 7. Technical architecture (current)
- Front end only: React 18, Vite, TypeScript, Tailwind, shadcn/ui, Recharts, React Router.
- No backend yet: all data is mock data in `src/data/mockData.ts` (types, sample records and helpers such as getWeakTopics, getAISummary, getSupportTips, getRiskDistribution, getStudentTermComparison and getParentNotifications).
- The "AI summary" is written by rules in the code, not by a real AI model.
- Login is visual only, with no real accounts or access control. A sign-out option was requested earlier but has not been confirmed in the app.
- Saving new assessments or interventions does not keep the data after the page is reloaded.
- Tests: Vitest (`src/test/termComparison.test.ts`).
- Shared building blocks: AppLayout (sidebar and header), PulseScore, RiskBadge, TrendIndicator, StatCard, NotificationBell.

## 8. MVP scope rules
In scope: tracking assessments, detecting risk, topic tracking, parent visibility, intervention tracking.
Out of scope: fees, attendance, timetable, chat, transport, homework portal, LMS, WAEC library, behaviour tracking, full report cards.

## 9. Known gaps and suggested next steps
1. Enable Lovable Cloud: real teacher and parent accounts and saved data (sessions, terms, classes, students, assessments, scores, interventions).
2. Calculate the Pulse Score and risk level from real scores using the defined formula, and add tests for each rule.
3. Write the plain-language summaries and tips with a real AI model.
4. Fill in real 2nd and 3rd Term data and let users switch between sessions and terms.
5. Parent access tied to their own child only; email alerts when the child's risk level changes.
6. Admin role (later): manage classes, teachers and sessions.
7. Polish: the sidebar logo is hard to read on the dark background; the mobile flows still need to be checked.

Approving this plan saves this overview as a reference document in the project. It changes nothing in the app itself. Pick a next step from section 9 when you're ready to build.
