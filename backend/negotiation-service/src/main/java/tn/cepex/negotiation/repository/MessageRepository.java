package tn.cepex.negotiation.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import tn.cepex.negotiation.entity.Message;
import java.util.UUID;
import java.util.List;
public interface MessageRepository extends JpaRepository<Message, UUID> {
    List<Message> findByNegotiationIdOrderByCreatedAtAsc(UUID negotiationId);
}
