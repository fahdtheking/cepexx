package tn.cepex.negotiation.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "offers")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Offer {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Column(name = "negotiation_id")
    private UUID negotiationId;

    @Column(name = "offered_by_org_id")
    private UUID offeredByOrgId;

    @Column(name = "offer_type")
    private String offerType; // INITIAL, COUNTER

    @Column(nullable = false)
    private Double price;

    @Builder.Default
    private String currency = "TND";

    @Column(name = "delivery_terms")
    private String deliveryTerms;

    @Column(name = "payment_terms")
    private String paymentTerms;

    @Column(name = "validity_period")
    private Integer validityPeriod;

    @Builder.Default
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "terms_and_conditions")
    private String termsAndConditions = "{}";

    @Builder.Default
    @JdbcTypeCode(SqlTypes.JSON)
    private String attachments = "[]";

    @Builder.Default
    private String status = "PENDING";

    @Builder.Default
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
}
