---
title: Agentic Job Search Copilot
banner: /works/covers/agentic-job-search-copilot-flow.svg
role: September 2026–present · In development
tags: [AI agents, Python, LangGraph, Streamlit]
---

An AI job search assistant in development, designed to reduce the repetitive work of finding suitable roles, analysing job descriptions and preparing tailored CVs. It connects job discovery, match scoring, CV generation and verification with application tracking, while keeping final decisions with the job seeker.

### Workflow design

LangGraph coordinates clearly defined workflow nodes and routes each role according to its review outcome. Unsuitable roles stop; incomplete job descriptions pause for human input; suitable roles progress to match scoring and CV tailoring.

- **Job analysis and matching:** extracts responsibilities, skills and risk signals, then evaluates the role against personal preferences, location, salary and work-authorisation requirements. Results include supporting evidence and gaps.
- **Factual CV tailoring:** creates a tailoring plan and a role-specific draft from the Master CV and user-confirmed information, then checks for unsupported or exaggerated claims. Missing experience and skills are identified as gaps.
- **Human review and application tracking:** users can edit, regenerate or reject drafts, export reviewed CVs as DOCX and PDF, then apply manually and record their progress.

### Progress and next steps

Development began in **September 2026 and is ongoing**. The current local MVP supports Lever job intake, manually saved links with full job descriptions, CV verification and version management, and document export following review. Streamlit provides Jobs, Review & Export and Applications pages; SQLite stores workflow status so interrupted work can be resumed.

Planned extensions include Greenhouse, Adzuna and Reed connectors, user-authorised job-alert emails, scheduled discovery and similarity-based deduplication across sources.

The diagram above presents the overall project design. <a href="/works/covers/agentic-job-search-copilot-flow.svg" target="_blank" rel="noopener noreferrer">Open the full workflow diagram</a>.

Users make the final application decision and submit applications themselves.
