package tn.cepex.negotiation.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "tenders")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Tender {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Column(name = "buyer_org_id", nullable = false)
    private UUID buyerOrgId;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private String category;

    @Builder.Default
    @Column(name = "sensitivity_level")
    private String sensitivityLevel = "STANDARD";

    @Column(name = "estimated_value")
    private Double estimatedValue;

    @Builder.Default
    private String currency = "TND";

    private LocalDateTime deadline;

    @Builder.Default
    @JdbcTypeCode(SqlTypes.JSON)
    private String requirements = "{}";

    @Builder.Default
    private String status = "DRAFT";

    @Builder.Default
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    @Builder.Default
    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();
}
