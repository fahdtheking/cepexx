package tn.cepex.negotiation.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "negotiations")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Negotiation {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Column(name = "tender_id")
    private UUID tenderId;

    @Column(name = "supplier_org_id")
    private UUID supplierOrgId;

    @Builder.Default
    private String status = "INITIATED";

    @Column(name = "current_offer_id")
    private UUID currentOfferId;

    @Builder.Default
    @Column(name = "ai_risk_score")
    private Double aiRiskScore = 0.0;

    @Builder.Default
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "ai_risk_analysis")
    private String aiRiskAnalysis = "{}";

    @Builder.Default
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    @Builder.Default
    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();
}
