package tn.cepex.contract.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "contracts")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Contract {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Column(name = "negotiation_id")
    private UUID negotiationId;

    @Column(name = "contract_number", unique = true, nullable = false)
    private String contractNumber;

    @Column(name = "pdf_url")
    private String pdfUrl;

    @Column(name = "sha256_hash", nullable = false)
    private String sha256Hash;

    @Column(name = "verification_token", unique = true, nullable = false)
    private String verificationToken;

    @Column(name = "qr_code_data", columnDefinition = "TEXT")
    private String qrCodeData;

    @Column(name = "consensus_approval_reference")
    private UUID consensusApprovalReference;

    @Column(name = "signed_by_buyer_at")
    private LocalDateTime signedByBuyerAt;

    @Column(name = "signed_by_supplier_at")
    private LocalDateTime signedBySupplierAt;

    @Builder.Default
    private String status = "DRAFT";

    @Builder.Default
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
}
