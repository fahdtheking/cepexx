package tn.cepex.contract.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import tn.cepex.contract.entity.Contract;
import tn.cepex.contract.entity.User;
import tn.cepex.contract.repository.ContractRepository;
import tn.cepex.contract.service.AuditLogService;

import java.time.LocalDateTime;
import java.util.UUID;

@RestController
@RequestMapping("/api/contracts")
@RequiredArgsConstructor
public class ContractController {

    private final ContractRepository repository;
    private final AuditLogService auditLogService;

    @PostMapping("/finalize")
    public ResponseEntity<Contract> finalizeContract(@RequestBody Contract contract, @AuthenticationPrincipal User user) {
        contract.setVerificationToken(UUID.randomUUID().toString());
        contract.setCreatedAt(LocalDateTime.now());
        contract.setStatus("PENDING_SIGNATURES");
        Contract saved = repository.save(contract);

        auditLogService.log(user.getId(), "CONTRACT_FINALIZED", "Contract", saved.getId(), "{\"contractNumber\":\"" + saved.getContractNumber() + "\"}");
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/verify/{token}")
    public ResponseEntity<Contract> verifyContract(@PathVariable String token) {
        return repository.findByVerificationToken(token)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/negotiation/{negotiationId}")
    public ResponseEntity<Contract> getByNegotiation(@PathVariable UUID negotiationId) {
        return repository.findByNegotiationId(negotiationId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
