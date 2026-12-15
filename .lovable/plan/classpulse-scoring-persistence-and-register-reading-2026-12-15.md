# ClassPulse: scoring, persistence, and register reading

## What will change
- Refine Pulse Score risk assignment so very low recent results plus a declining trend can trigger Critical Support, and verify Joshua and Michael's recorded histories with concrete tests.
- Save assessments and scores, intervention logs, and attendance records for each teacher's own created classes and student lists; restore them when that teacher returns.
- Replace simulated Attendance photo extraction with a real AI review that reads the register date, student names, and present/late/absent marks; teachers can correct the draft before saving.

## Approach
- Add RLS-protected records tied to teacher-owned classes and their student IDs. Signed-in teachers choose one of their classes on assessment, intervention, and attendance forms; keep the existing seeded demo flow available without an account.
- Wire existing assessment, intervention, and attendance screens to load and save those records; connect saved attendance back to student profiles.
- Extend the current authenticated register-reading function pattern with a structured image-reading function, then deploy and verify it through the Attendance flow.

## Technical details
- Reuse existing Lovable Cloud authentication, generated database types, AI Gateway configuration, and UI patterns.
- Keep student scores, Pulse Score, risk level, trend, and average derived from assessment history; never seed derived values by hand.
- Add focused Pulse Score tests and verify the signed-in teacher persistence and image extraction paths where the test environment permits.
