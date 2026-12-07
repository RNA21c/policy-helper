# Internal Policy & Spec AI Assistant

A full-stack Next.js and TypeScript web application powered by the Anthropic Claude API (`claude-haiku-5-5`). Built to demonstrate safe, document-grounded internal AI tooling for construction and IT operations teams.

**Live Demo:** https://policy-helper-beta.vercel.app

## Key Features
- **Document-Grounded Prompt Guardrails:** Instructs Claude to answer strictly from approved internal SOPs and technical specifications, refusing to extrapolate or hallucinate.
- **Secure Server-Side API Routing:** Isolates `ANTHROPIC_API_KEY` inside Next.js App Router backend endpoints (`app/api/ask/route.ts`) rather than exposing credentials client-side.
- **CI/CD Cloud Deployment:** Automated builds and production hosting via GitHub and Vercel.
