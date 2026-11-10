# ClassPulse: scoring, persistence, and register reading

## What will change
- Refine Pulse Score risk assignment so very low recent results plus a declining trend can trigger Critical Support, and verify Joshua and Michael's recorded histories with concrete tests.
- Save teacher-created assessments and scores, intervention logs, and attendance records in Lovable Cloud, scoped to the signed-in teacher and restored when they return.
- Replace simulated Attendance photo extraction with a real AI review that reads the register date, student names, and present/late/absent marks; teachers can correct the draft before saving.

## Approach
- Add RLS-protected, teacher-owned tables for assessment records, interventions, and attendance. Use them only for signed-in teachers and keep the existing seeded demo available for the demo flow.
- Wire existing assessment, intervention, and attendance screens to load and save those records; connect saved attendance back to student profiles.
- Extend the current authenticated register-reading function pattern with a structured image-reading function, then deploy and verify it through the Attendance flow.

## Technical details
- Reuse existing Lovable Cloud authentication, generated database types, AI Gateway configuration, and UI patterns.
- Keep student scores, Pulse Score, risk level, trend, and average derived from assessment history; never seed derived values by hand.
- Add focused Pulse Score tests and verify the signed-in teacher persistence and image extraction paths where the test environment permits.
