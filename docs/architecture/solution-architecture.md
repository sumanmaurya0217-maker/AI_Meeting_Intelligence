# Solution Architecture

## Architecture principles
- Clean Architecture and modular DDD boundaries.
- Repository and service patterns for persistence and business logic.
- Dependency injection and explicit interfaces for every domain service.
- Event-driven background processing with BullMQ and WebSocket progress updates.

## Monorepo structure
- apps/web: Next.js 15 experience for customer-facing and product UI.
- apps/api: NestJS API with modules for auth, organizations, meetings, and analytics.
- apps/worker: background job workers for transcription and AI analysis.
- apps/websocket: real-time socket gateway for progress and notifications.
- packages/ui: shared UI primitives.
- packages/types: cross-app domain types.
- packages/config: app configuration and environment helpers.
- packages/prompts: reusable AI prompts.

## Data layer
- PostgreSQL as system of record.
- Prisma as typed ORM and migration tool.
- Redis for caching and job orchestration.
- AWS S3 for audio/video storage.

## Security
- RBAC with organization-level scopes.
- Zod DTO validation and Prisma-backed persistence.
- Audit logs for administrative changes.
- Support for Google and Microsoft OAuth in later phases.
