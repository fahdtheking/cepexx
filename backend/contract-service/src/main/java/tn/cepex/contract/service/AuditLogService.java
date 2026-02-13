package tn.cepex.contract.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import tn.cepex.contract.entity.AuditLog;
import tn.cepex.contract.repository.AuditLogRepository;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuditLogService {
    private final AuditLogRepository repository;

    public void log(UUID actorId, String action, String entityType, UUID entityId, String details) {
        var log = AuditLog.builder()
                .actorUserId(actorId)
                .action(action)
                .entityType(entityType)
                .entityId(entityId)
                .details(details)
                .build();
        repository.save(log);
    }
}
