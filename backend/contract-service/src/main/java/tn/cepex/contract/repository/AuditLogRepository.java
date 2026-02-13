package tn.cepex.contract.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.cepex.contract.entity.AuditLog;

import java.util.UUID;

public interface AuditLogRepository extends JpaRepository<AuditLog, UUID> {
}
