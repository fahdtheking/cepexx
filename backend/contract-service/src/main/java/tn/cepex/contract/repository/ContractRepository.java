package tn.cepex.contract.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.cepex.contract.entity.Contract;

import java.util.Optional;
import java.util.UUID;

public interface ContractRepository extends JpaRepository<Contract, UUID> {
    Optional<Contract> findByVerificationToken(String verificationToken);
    Optional<Contract> findByNegotiationId(UUID negotiationId);
}
