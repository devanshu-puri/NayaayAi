CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(20) UNIQUE,
    name VARCHAR(255) NOT NULL,
    aadhaar_hash VARCHAR(64),
    wallet_address VARCHAR(100),
    password_hash VARCHAR(255) NOT NULL,
    preferred_language VARCHAR(10) DEFAULT 'en',
    role VARCHAR(20) DEFAULT 'user',
    email_verified BOOLEAN DEFAULT FALSE,
    phone_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP WITH TIME ZONE
);

CREATE TABLE cases (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    case_type VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'draft',
    court_type VARCHAR(100),
    case_number VARCHAR(100),
    court_name VARCHAR(255),
    filing_date DATE,
    next_hearing_date DATE,
    limitation_date DATE,
    win_probability DECIMAL(5,2),
    estimated_duration_days INTEGER,
    estimated_cost DECIMAL(12,2),
    blockchain_hash VARCHAR(100),
    blockchain_tx VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    case_id UUID REFERENCES cases(id),
    user_id UUID REFERENCES users(id),
    document_type VARCHAR(50) NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_size INTEGER,
    mime_type VARCHAR(100),
    file_path VARCHAR(1024),
    ipfs_hash VARCHAR(100),
    blockchain_hash VARCHAR(100),
    blockchain_tx VARCHAR(100),
    is_encrypted BOOLEAN DEFAULT FALSE,
    is_public BOOLEAN DEFAULT FALSE,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE lawyers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    bar_council_id VARCHAR(100) UNIQUE NOT NULL,
    bar_council_state VARCHAR(100),
    enrollment_date DATE,
    specialization TEXT[],
    experience_years INTEGER,
    languages TEXT[],
    courts TEXT[],
    city VARCHAR(100),
    state VARCHAR(100),
    rating DECIMAL(3,2) DEFAULT 0.0,
    total_reviews INTEGER DEFAULT 0,
    total_cases INTEGER DEFAULT 0,
    cases_won INTEGER DEFAULT 0,
    pro_bono_available BOOLEAN DEFAULT FALSE,
    hourly_rate DECIMAL(10,2),
    consultation_fee DECIMAL(10,2),
    verified BOOLEAN DEFAULT FALSE,
    bio TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE lawyer_reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lawyer_id UUID REFERENCES lawyers(id),
    user_id UUID REFERENCES users(id),
    case_id UUID REFERENCES cases(id),
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    verified_consultation BOOLEAN DEFAULT FALSE,
    helpful_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE odr_cases (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    plaintiff_id UUID REFERENCES users(id),
    defendant_id UUID REFERENCES users(id),
    claim_amount DECIMAL(10,2) CHECK (claim_amount <= 50000),
    claim_type VARCHAR(50),
    plaintiff_statement TEXT,
    defendant_statement TEXT,
    status VARCHAR(50) DEFAULT 'initiated',
    plaintiff_agreed_ai BOOLEAN DEFAULT FALSE,
    defendant_agreed_ai BOOLEAN DEFAULT FALSE,
    ai_decision JSONB,
    final_outcome VARCHAR(100),
    final_award DECIMAL(10,2),
    blockchain_tx VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE chat_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    session_id UUID NOT NULL,
    message TEXT NOT NULL,
    response TEXT NOT NULL,
    sources JSONB,
    language VARCHAR(10) DEFAULT 'en',
    intent VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE judgments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    citation VARCHAR(255) UNIQUE NOT NULL,
    court VARCHAR(255),
    judges TEXT[],
    judgment_date DATE,
    case_type VARCHAR(100),
    acts TEXT[],
    sections TEXT[],
    summary TEXT,
    headnotes TEXT,
    full_text_path VARCHAR(1024),
    outcome VARCHAR(50),
    qdrant_id UUID,
    source_url VARCHAR(1024),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE government_schemes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scheme_name VARCHAR(255) NOT NULL,
    scheme_code VARCHAR(100) UNIQUE NOT NULL,
    ministry VARCHAR(255),
    category VARCHAR(100),
    description TEXT,
    eligibility JSONB,
    benefits TEXT,
    application_process TEXT,
    documents_required TEXT[],
    official_url VARCHAR(1024),
    helpline VARCHAR(100),
    is_central BOOLEAN DEFAULT TRUE,
    state VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    keywords TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE emergency_incidents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    incident_type VARCHAR(50),
    incident_timestamp TIMESTAMP WITH TIME ZONE NOT NULL,
    location JSONB,
    description TEXT,
    evidence_ipfs JSONB,
    blockchain_hash VARCHAR(100),
    blockchain_tx VARCHAR(100),
    emergency_contacts_notified BOOLEAN DEFAULT FALSE,
    fir_generated BOOLEAN DEFAULT FALSE,
    fir_number VARCHAR(100),
    police_station VARCHAR(255),
    status VARCHAR(50) DEFAULT 'recorded',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    type VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    link VARCHAR(1024),
    is_read BOOLEAN DEFAULT FALSE,
    priority VARCHAR(20) DEFAULT 'normal',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE audit_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(100),
    entity_id UUID,
    old_value JSONB,
    new_value JSONB,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Triggers for updated_at
CREATE OR REPLACE FUNCTION trigger_set_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_timestamp_users BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();
CREATE TRIGGER set_timestamp_cases BEFORE UPDATE ON cases FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();
CREATE TRIGGER set_timestamp_documents BEFORE UPDATE ON documents FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();
CREATE TRIGGER set_timestamp_lawyers BEFORE UPDATE ON lawyers FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();
CREATE TRIGGER set_timestamp_lawyer_reviews BEFORE UPDATE ON lawyer_reviews FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();
CREATE TRIGGER set_timestamp_odr_cases BEFORE UPDATE ON odr_cases FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();
CREATE TRIGGER set_timestamp_chat_history BEFORE UPDATE ON chat_history FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();
CREATE TRIGGER set_timestamp_judgments BEFORE UPDATE ON judgments FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();
CREATE TRIGGER set_timestamp_government_schemes BEFORE UPDATE ON government_schemes FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();
CREATE TRIGGER set_timestamp_emergency_incidents BEFORE UPDATE ON emergency_incidents FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();
CREATE TRIGGER set_timestamp_notifications BEFORE UPDATE ON notifications FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();
CREATE TRIGGER set_timestamp_audit_log BEFORE UPDATE ON audit_log FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();
