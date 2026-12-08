# Jessie Francis Catubay — Portfolio

Personal developer portfolio built with Next.js App Router, React, and TypeScript. It includes a responsive monochrome design, persisted light/dark themes, project and contact pages, and an interactive preemptive SJF scheduling calculator.

## Pages

- `/` — Introduction and selected projects
- `/about` — Background, skills, and resume
- `/projects` — Project links and previews
- `/scheduling` — SJF scheduling calculator
- `/contact` — Social links and email contact

The theme toggle saves the selection in browser storage and uses the system color preference when no selection has been saved. The contact form prepares a message in the visitor's email application; it does not submit data to a server.

## Development

```bash
npm install
npm run dev
```

Run the checks and production build with:

```bash
npm run lint
npm run build
```
