CREATE TABLE IF NOT EXISTS organizations (
    id VARCHAR(36) PRIMARY KEY,
    org_key VARCHAR(64) NOT NULL,
    name VARCHAR(255) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    plan VARCHAR(64) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_org_key_lowercase CHECK (org_key = lower(org_key))
);

CREATE UNIQUE INDEX IF NOT EXISTS ux_organizations_org_key ON organizations(org_key);

CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(36) PRIMARY KEY,
    okta_subject VARCHAR(255) NOT NULL, -- sub from Okta JWT
    email VARCHAR(320) NULL,
    display_name VARCHAR(255) NULL,
    picture_url VARCHAR(1024) NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    organization_id VARCHAR(36) NOT NULL,
    role_name VARCHAR(32) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_users_org FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
    CONSTRAINT ux_users_okta_subject UNIQUE (okta_subject)
);

CREATE TABLE IF NOT EXISTS invitations (
    id VARCHAR(36) PRIMARY KEY,
    organization_id VARCHAR(36) NOT NULL,
    email VARCHAR(320) NOT NULL,
    role_name VARCHAR(32) NOT NULL,
    token VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP NULL,
    accepted_at TIMESTAMP NULL,
    accepted_by_user_id VARCHAR(36) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
    FOREIGN KEY (accepted_by_user_id) REFERENCES users(id) ON DELETE SET NULL,
    CONSTRAINT ux_invitations_token UNIQUE (token)
);

CREATE INDEX IF NOT EXISTS ix_invitations_org_id ON invitations(organization_id);
CREATE INDEX IF NOT EXISTS ix_invitations_email ON invitations(email);

CREATE TABLE IF NOT EXISTS audit_log (
    id VARCHAR(36) PRIMARY KEY,
    organization_id VARCHAR(36) NULL,
    user_id VARCHAR(36) NULL,
    action VARCHAR(128) NOT NULL,
    entity_type VARCHAR(128) NULL,
    entity_id VARCHAR(128) NULL,
    ip_address VARCHAR(64) NULL,
    user_agent TEXT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE SET NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS ix_audit_log_org_id ON audit_log(organization_id);
CREATE INDEX IF NOT EXISTS ix_audit_log_user_id ON audit_log(user_id);
CREATE INDEX IF NOT EXISTS ix_audit_log_action ON audit_log(action);
