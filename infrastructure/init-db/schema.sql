-- Enable pgvector extension
CREATE EXTENSION IF NOT EXISTS vector;

-- Organizations and Users
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN ('EXPORTER', 'IMPORTER', 'BOTH')),
    industry VARCHAR(100) NOT NULL,
    country VARCHAR(3) NOT NULL DEFAULT 'TN',
    verification_status VARCHAR(20) DEFAULT 'PENDING' CHECK (verification_status IN ('PENDING', 'VERIFIED', 'REJECTED')),
    description TEXT,
    website VARCHAR(255),
    trade_license_url VARCHAR(500),
    certifications JSONB DEFAULT '[]',
    verification_documents JSONB DEFAULT '[]', -- Array of {type, url, uploaded_at}
    verification_meeting_requested BOOLEAN DEFAULT false,
    verification_meeting_notes TEXT,
    verification_meeting_scheduled_at TIMESTAMP,
    verification_meeting_room_url VARCHAR(500),
    verification_comments TEXT,
    verified_by UUID, -- REFERENCES users(id) added later after users table
    verified_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('ADMIN', 'NEGOTIATOR', 'VIEWER', 'CONSENSUS_MEMBER', 'CEPEX_ADMIN', 'GOVERNMENT_AUDITOR', 'INSTITUTIONAL_VERIFIER')),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE organizations ADD CONSTRAINT fk_verified_by FOREIGN KEY (verified_by) REFERENCES users(id);

-- Audit Logs for Traceability
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    actor_user_id UUID REFERENCES users(id),
    action VARCHAR(100) NOT NULL, -- e.g., 'ORGANIZATION_VERIFIED', 'TENDER_PUBLISHED', 'USER_ROLE_CHANGED'
    entity_type VARCHAR(50),
    entity_id UUID,
    details JSONB,
    ip_address VARCHAR(45),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Partner Discovery & Matching
CREATE TABLE partner_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id),
    services_offered TEXT[],
    products_categories VARCHAR(100)[],
    target_markets VARCHAR(3)[],
    minimum_order_value DECIMAL(15,2),
    maximum_order_value DECIMAL(15,2),
    payment_terms VARCHAR(100)[],
    certifications VARCHAR(100)[],
    embedding_vector VECTOR(384), -- For semantic search
    profile_completeness_score INTEGER DEFAULT 0,
    is_public BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tenders and Negotiations
CREATE TABLE tenders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    buyer_org_id UUID REFERENCES organizations(id),
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    sensitivity_level VARCHAR(30) DEFAULT 'STANDARD' CHECK (sensitivity_level IN ('STANDARD', 'SENSITIVE', 'PERSONALIZED_SENSITIVE')),
    estimated_value DECIMAL(15,2),
    currency VARCHAR(3) DEFAULT 'TND',
    deadline TIMESTAMP,
    requirements JSONB DEFAULT '{}',
    status VARCHAR(30) DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'PUBLISHED', 'UNDER_EVALUATION', 'NEGOTIATION', 'UNDER_CONSENSUS', 'APPROVED', 'AWARDED', 'CLOSED')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE negotiations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tender_id UUID REFERENCES tenders(id),
    supplier_org_id UUID REFERENCES organizations(id),
    status VARCHAR(30) DEFAULT 'INITIATED' CHECK (status IN ('INITIATED', 'IN_PROGRESS', 'PAUSED', 'COMPLETED', 'CANCELLED')),
    current_offer_id UUID,
    ai_risk_score DECIMAL(3,2) DEFAULT 0.0,
    ai_risk_analysis JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE offers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    negotiation_id UUID REFERENCES negotiations(id),
    offered_by_org_id UUID REFERENCES organizations(id),
    offer_type VARCHAR(20) NOT NULL CHECK (offer_type IN ('INITIAL', 'COUNTER')),
    price DECIMAL(15,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'TND',
    delivery_terms TEXT,
    payment_terms TEXT,
    validity_period INTEGER,
    terms_and_conditions JSONB DEFAULT '{}',
    attachments JSONB DEFAULT '[]',
    status VARCHAR(20) DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'ACCEPTED', 'REJECTED', 'SUPERSEDED')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Consensus Protocol
CREATE TABLE consensus_groups (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tender_id UUID REFERENCES tenders(id),
    winning_negotiation_id UUID REFERENCES negotiations(id),
    required_votes INTEGER NOT NULL,
    voting_model VARCHAR(20) DEFAULT 'SIMPLE_MAJORITY' CHECK (voting_model IN ('SIMPLE_MAJORITY', 'UNANIMOUS', 'WEIGHTED')),
    status VARCHAR(20) DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'APPROVED', 'REJECTED')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP
);

CREATE TABLE consensus_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    consensus_group_id UUID REFERENCES consensus_groups(id),
    user_id UUID REFERENCES users(id),
    role VARCHAR(30) NOT NULL CHECK (role IN ('BUYER', 'TECHNICAL_REVIEWER', 'COMPLIANCE_OFFICER', 'LEGAL_REVIEWER', 'EXTERNAL_AUDITOR')),
    vote_weight INTEGER DEFAULT 1,
    vote_status VARCHAR(20) DEFAULT 'PENDING' CHECK (vote_status IN ('PENDING', 'APPROVED', 'REJECTED')),
    vote_comment TEXT,
    voted_at TIMESTAMP
);

-- Contracts
CREATE TABLE contracts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    negotiation_id UUID REFERENCES negotiations(id),
    contract_number VARCHAR(50) UNIQUE NOT NULL,
    pdf_url VARCHAR(500),
    sha256_hash VARCHAR(64) NOT NULL,
    verification_token VARCHAR(100) UNIQUE NOT NULL,
    qr_code_data TEXT,
    consensus_approval_reference UUID REFERENCES consensus_groups(id),
    signed_by_buyer_at TIMESTAMP,
    signed_by_supplier_at TIMESTAMP,
    status VARCHAR(20) DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'PENDING_SIGNATURES', 'FULLY_SIGNED', 'EXPIRED')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- AI Memory and Context
CREATE TABLE ai_conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    negotiation_id UUID REFERENCES negotiations(id),
    user_id UUID REFERENCES users(id),
    conversation_context JSONB DEFAULT '{}',
    embedding_vector VECTOR(384),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE ai_memory_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID REFERENCES ai_conversations(id),
    memory_type VARCHAR(30) CHECK (memory_type IN ('FACT', 'PREFERENCE', 'PATTERN', 'OUTCOME')),
    content TEXT NOT NULL,
    importance_score DECIMAL(3,2) DEFAULT 0.5,
    embedding_vector VECTOR(384),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Messaging and Notifications
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    negotiation_id UUID REFERENCES negotiations(id),
    sender_user_id UUID REFERENCES users(id),
    message_type VARCHAR(20) DEFAULT 'TEXT' CHECK (message_type IN ('TEXT', 'SYSTEM', 'AI_SUGGESTION')),
    content TEXT NOT NULL,
    attachments JSONB DEFAULT '[]',
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_organizations_type_industry ON organizations(type, industry);
CREATE INDEX idx_partner_profiles_embedding ON partner_profiles USING ivfflat (embedding_vector vector_cosine_ops);
CREATE INDEX idx_tenders_status_category ON tenders(status, category);
CREATE INDEX idx_negotiations_tender_supplier ON negotiations(tender_id, supplier_org_id);
CREATE INDEX idx_offers_negotiation_status ON offers(negotiation_id, status);
CREATE INDEX idx_messages_negotiation_created ON messages(negotiation_id, created_at);
CREATE INDEX idx_ai_memory_embedding ON ai_memory_entries USING ivfflat (embedding_vector vector_cosine_ops);
CREATE INDEX idx_audit_logs_actor ON audit_logs(actor_user_id);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_created ON audit_logs(created_at DESC);

-- Seed Initial Admin User
-- Password is 'admin123' (hashed) - Placeholder, will be managed by Auth Service
-- For now, we just define the structure.
