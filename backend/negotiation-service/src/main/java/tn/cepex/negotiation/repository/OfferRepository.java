package tn.cepex.negotiation.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import tn.cepex.negotiation.entity.Offer;
import java.util.UUID;
import java.util.List;
public interface OfferRepository extends JpaRepository<Offer, UUID> {
    List<Offer> findByNegotiationId(UUID negotiationId);
}
