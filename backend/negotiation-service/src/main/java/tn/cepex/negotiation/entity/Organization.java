package tn.cepex.negotiation.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "organizations")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Organization {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String type; // EXPORTER, IMPORTER, BOTH

    @Column(nullable = false)
    private String industry;

    @Builder.Default
    @Column(nullable = false)
    private String country = "TN";

    @Builder.Default
    @Column(name = "verification_status")
    private String verificationStatus = "PENDING";

    private String description;
    private String website;

    @Column(name = "trade_license_url")
    private String tradeLicenseUrl;

    @Builder.Default
    @JdbcTypeCode(SqlTypes.JSON)
    private String certifications = "[]";

    @Builder.Default
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "verification_documents")
    private String verificationDocuments = "[]";

    @Builder.Default
    @Column(name = "verification_meeting_requested")
    private boolean verificationMeetingRequested = false;

    @Column(name = "verification_meeting_notes")
    private String verificationMeetingNotes;

    @Column(name = "verification_meeting_scheduled_at")
    private LocalDateTime verificationMeetingScheduledAt;

    @Column(name = "verification_meeting_room_url")
    private String verificationMeetingRoomUrl;

    @Column(name = "verification_comments")
    private String verificationComments;

    @Column(name = "verified_by")
    private UUID verifiedBy;

    @Column(name = "verified_at")
    private LocalDateTime verifiedAt;

    @Builder.Default
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    @Builder.Default
    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();
}
