---
id: 4
title: "Non-Goals and Architecture Constitution Update"
stage: constitution
date_iso: "2025-12-17"
surface: "agent"
model: "Claude Sonnet 4"
feature: "ai-native-textbook"
branch: "main"
user: "Sidra Mazhar"
command: "Update constitution with Non-Goals and Architecture principles"
labels: ["constitution", "non-goals", "architecture", "tech-decisions", "structure"]
links: {
  "SPEC": null,
  "TICKET": null,
  "ADR": null,
  "PR": null
}
files_yaml:
  - ".specify/memory/constitution.md"
  - "history/prompts/constitution/4-non-goals-architecture-constitution-update.constitution.prompt.md"
tests_yaml: []
prompt_text: |
  Update the project constitution to include:
  
  Non-Goals:
  - No extra animation beyond minimal useful motion
  - No overly long chapters (short + clear only)
  - No complex robotics code - only educational content
  
  Architecture principles:
  - Keep frontend extremely simple, readable
  - Keep backend modular (FastAPI + service + routes)
  - All data must be stored cleanly in neon + Qdrant
  - Use clean folder structure: /backend /website /rag /agent
  - Use reusable agent skills for bonus scoring
response_text: |
  Updated the project constitution to include:
  
  Non-Goals section that clarifies project boundaries:
  - Animation limited to minimal useful motion
  - Chapters must be short and clear
  - Focus on educational content, not complex robotics code
  
  Architecture Principles section that defines technical approach:
  - Simple, readable frontend
  - Modular backend with FastAPI
  - Neon and Qdrant for data storage
  - Defined folder structure (/backend /website /rag /agent)
  - Reusable agent skills for bonus scoring functionality
  
  These updates provide clearer direction on what to avoid and how to structure the system.
outcome: "Successfully added Non-Goals and Architecture Principles sections to the constitution."
evaluation: "Constitution now clearly defines project boundaries and technical architecture, preventing scope creep and guiding implementation decisions."
---

# Constitution Update Summary

## Request
User requested updates to include Non-Goals and Architecture Principles sections in the constitution.

## Response
Added two new sections to the constitution: Non-Goals that clarify project boundaries and Architecture Principles that define the technical approach.

## Files Created/Modified
- Updated `.specify/memory/constitution.md` with Non-Goals and Architecture Principles sections
- Created `history/prompts/constitution/4-non-goals-architecture-constitution-update.constitution.prompt.md` (this file)

## Outcome
Successfully enhanced the constitution to include clear project boundaries and technical architecture guidelines.