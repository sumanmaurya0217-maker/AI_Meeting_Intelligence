# Product Requirements Document

## Product overview
SalesPilot AI is an AI-native meeting intelligence platform aimed at enterprise revenue organizations. It captures meetings, extracts structured insights, supports CRM integrations, and delivers AI coaching for sales teams.

## Goals
- Replace manual note-taking and follow-up with automated intelligence.
- Give sales managers and revenue leaders a real-time view of pipeline health.
- Provide enterprise-grade security, tenancy, and integration readiness.

## Core user journeys
1. A sales rep uploads or records a meeting and receives transcripts and insights.
2. A sales manager reviews objections, buying signals, and action items for a team.
3. A revenue leader evaluates forecast health and coaching signals across the organization.

## Non-functional requirements
- Multi-tenant architecture with strict isolation.
- Secure auth with JWT and refresh tokens.
- Event-driven processing for transcription and AI analysis.
- Observability, health checks, and auditability.

## Phase 1 delivery scope
- PRD and architecture docs
- Monorepo scaffolding
- Prisma schema foundation
- Authentication and organization management skeleton
- Web app shell and API skeleton
