# Enterprise B2B Negotiation Platform - CEPEX Tunis

Institutional B2B Negotiation Platform for Tunisian export promotion.

## System Architecture

The platform is built using a microservices architecture:

- **Auth Service**: Manages users, organizations, RBAC, and exporter onboarding workflows.
- **Negotiation Service**: Handles tenders, structured offers, and real-time messaging via WebSockets.
- **Contract Service**: Manages digital contract finalization, secure storage (MinIO), and QR verification.
- **AI Service**: Provides semantic partner matching and negotiation insights using LangChain4j.
- **Consensus Service**: Supports multi-party voting for high-value trade approvals.
- **Partner Service**: Manages organization profiles and discovery.

### Tech Stack

- **Backend**: Spring Boot 3.2, Java 21, Spring Security, JWT, JPA, Hibernate.
- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS.
- **Data Layer**: PostgreSQL 15 (with pgvector), Redis 7.
- **Infrastructure**: Docker Compose, MinIO, ChromaDB.

## Project Structure

```
b2b-negotiation-platform/
├── backend/
│   ├── auth-service/         # Authentication & Exporter Onboarding
│   ├── negotiation-service/  # Tenders & Real-time Negotiation
│   ├── contract-service/     # Digital Signing & Verification
│   ├── ai-service/           # Semantic Match & Insights
│   ├── consensus-service/    # Multi-party Voting
│   ├── partner-service/      # Profile Management
│   └── shared/               # Shared entities and logic
├── frontend/
│   └── web-app/              # Next.js 14 Application
├── infrastructure/
│   ├── docker-compose.yml    # Full stack local setup
│   └── init-db/              # SQL schema initialization
└── README.md
```

## Getting Started

### 1. Infrastructure Setup

Start the supporting services (Database, Cache, Vector DB, File Store):

```bash
cd infrastructure
docker compose up -d
```

### 2. Backend Services

Each service can be run independently using Maven:

```bash
cd backend/auth-service
mvn spring-boot:run
```

### 3. Frontend Application

```bash
cd frontend/web-app
npm install
npm run dev
```

## Key Features

- **Institutional Governance**: Roles for `CEPEX_ADMIN` and `GOVERNMENT_AUDITOR` with full audit logging.
- **Exporter Onboarding**: Multi-step verification workflow with document uploads and Jitsi meeting integration.
- **Live Negotiation**: Real-time back-and-forth offers with a live contract preview sidebar.
- **Digital Signing**: Cryptographic contract hashing (SHA-256) and QR-code-based public verification.
- **AI Matchmaking**: Semantic search for partners based on plain-language requirements.
