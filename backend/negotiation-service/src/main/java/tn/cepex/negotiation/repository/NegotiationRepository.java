package tn.cepex.negotiation.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import tn.cepex.negotiation.entity.Negotiation;
import java.util.UUID;
import java.util.List;
public interface NegotiationRepository extends JpaRepository<Negotiation, UUID> {
    List<Negotiation> findByTenderId(UUID tenderId);
    List<Negotiation> findBySupplierOrgId(UUID supplierOrgId);
}
