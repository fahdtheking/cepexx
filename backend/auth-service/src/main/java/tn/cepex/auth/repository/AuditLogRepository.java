package tn.cepex.auth.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.cepex.auth.entity.AuditLog;

import java.util.UUID;

public interface AuditLogRepository extends JpaRepository<AuditLog, UUID> {
}
