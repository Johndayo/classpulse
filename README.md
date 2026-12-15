# Class Pulse Monitor

Build a polished MVP web app called ClassPulse.




ClassPulse is a term-based academic early-warning and intervention platform for Nigerian secondary schools. It helps teachers and parents track student performance across the academic term, detect learning problems early, understand weak topics, and act before end-of-term failure.




Use the Project Knowledge as the source of truth.




Please generate the MVP with these priorities:




1. Teacher workflow

- Teacher login screen

- Academic session and term selector

- Class dashboard for a sample class like SS2 Science

- Student list

- Add assessment flow

- Assessment fields: title, subject, topic, date, term

- Score entry table for students

- Analytics dashboard after scores are saved

- Student detail page with Pulse Score, risk level, trend chart, weak topics, intervention history

- Intervention logging form




2. Parent workflow

- Parent login or secure child access screen

- Child dashboard showing:

  - student name

  - class

  - current term

  - Pulse Score

  - risk level

  - average score

  - line chart for performance trend

  - bar chart for weak topics

  - plain-language AI summary

  - support tips




3. Core analytics

- Pulse Score displayed clearly

- Risk categories:

  - On Track

  - Monitor

  - At Risk

  - Critical Support Needed

- Weak topic detection

- Class average trend

- Risk distribution chart

- Term comparison chart




4. Nigerian school structure

- Must support Academic Session

- Must support 1st Term, 2nd Term, 3rd Term inside a session

- Show this clearly in the UI




5. Design requirements

- Clean, modern, professional dashboard UI

- Blue, white, and gray palette

- Minimal but polished

- Strong spacing and hierarchy

- Responsive on desktop and mobile

- Charts should be readable and parent-friendly

- Avoid clutter




6. Demo-ready seeded data

Create realistic mock data for:

- Bright Future College, Calabar

- 2025/2026 Academic Session

- 1st Term

- Class: SS2 Science

- 10–15 students

- Subject examples: Mathematics, English, Biology

- Topic examples: Algebraic Expressions, Comprehension, Cell Structure

- Include at least 2 students with declining performance

- Include weak topics and one logged intervention




7. Information architecture

Create clear navigation for:

- Teacher dashboard

- Parent dashboard

- Student detail page

- Add assessment

- Intervention log




8. UX behavior

- Teacher should understand class risk in seconds

- Parent should understand child status in under a minute

- AI summaries must be short and simple

- Make the app feel like a real education product, not a generic admin panel




Important:

- Focus on MVP only

- Do not add school fees, attendance, timetable, chat, transport, or LMS features

- Make the first version visually strong and demo-ready

- Use realistic labels and Nigerian school language

- Start by generating the main screens, layout, navigation, and seeded demo data

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://classpulse.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/ed0b5775-5ba8-4c4c-b76e-e9bc5e6f815f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
