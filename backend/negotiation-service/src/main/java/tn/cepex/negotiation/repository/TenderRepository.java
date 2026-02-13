package tn.cepex.negotiation.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import tn.cepex.negotiation.entity.Tender;
import java.util.UUID;
public interface TenderRepository extends JpaRepository<Tender, UUID> {}
