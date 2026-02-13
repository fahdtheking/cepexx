package tn.cepex.auth.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import tn.cepex.auth.entity.Organization;
import tn.cepex.auth.entity.User;
import tn.cepex.auth.repository.OrganizationRepository;
import tn.cepex.auth.service.AuditLogService;
import tn.cepex.auth.service.MinioService;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/organizations")
@RequiredArgsConstructor
public class OrganizationController {

    private final OrganizationRepository repository;
    private final MinioService minioService;
    private final AuditLogService auditLogService;
    private final tn.cepex.auth.service.AuthenticationService authService;

    @PostMapping("/register")
    public ResponseEntity<Organization> registerOrganization(@RequestBody Organization org, @AuthenticationPrincipal User user) {
        org.setVerificationStatus("PENDING");
        Organization saved = repository.save(org);

        // Link user to organization
        authService.updateUserOrganization(user.getId(), saved);

        auditLogService.log(user.getId(), "ORGANIZATION_REGISTERED", "Organization", saved.getId(), "{\"name\":\"" + saved.getName() + "\"}");
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/{id}/documents")
    public ResponseEntity<String> uploadDocument(
            @PathVariable UUID id,
            @RequestParam("file") MultipartFile file,
            @RequestParam("type") String type,
            @AuthenticationPrincipal User user
    ) throws Exception {
        String path = "orgs/" + id + "/" + type + "_" + System.currentTimeMillis() + "_" + file.getOriginalFilename();
        String url = minioService.uploadFile(file, path);

        Organization org = repository.findById(id).orElseThrow();
        // Append to verificationDocuments JSON - simplified for demo
        org.setVerificationDocuments("[{\"type\":\"" + type + "\", \"url\":\"" + url + "\"}]");
        repository.save(org);

        auditLogService.log(user.getId(), "DOCUMENT_UPLOADED", "Organization", id, "{\"type\":\"" + type + "\", \"url\":\"" + url + "\"}");
        return ResponseEntity.ok(url);
    }

    @PostMapping("/{id}/request-meeting")
    public ResponseEntity<Void> requestMeeting(@PathVariable UUID id, @AuthenticationPrincipal User user) {
        Organization org = repository.findById(id).orElseThrow();
        org.setVerificationMeetingRequested(true);
        repository.save(org);

        auditLogService.log(user.getId(), "VERIFICATION_MEETING_REQUESTED", "Organization", id, null);
        return ResponseEntity.ok().build();
    }

    // Admin Endpoints
    @GetMapping("/pending")
    @PreAuthorize("hasRole('CEPEX_ADMIN')")
    public ResponseEntity<List<Organization>> getPendingOrganizations() {
        // Mocking filter
        return ResponseEntity.ok(repository.findAll().stream()
                .filter(o -> "PENDING".equals(o.getVerificationStatus()))
                .toList());
    }

    @PostMapping("/{id}/verify")
    @PreAuthorize("hasRole('CEPEX_ADMIN')")
    public ResponseEntity<Void> verifyOrganization(
            @PathVariable UUID id,
            @RequestParam boolean approve,
            @RequestParam(required = false) String comments,
            @AuthenticationPrincipal User admin
    ) {
        Organization org = repository.findById(id).orElseThrow();
        org.setVerificationStatus(approve ? "VERIFIED" : "REJECTED");
        org.setVerificationComments(comments);
        org.setVerifiedBy(admin.getId());
        org.setVerifiedAt(LocalDateTime.now());
        repository.save(org);

        auditLogService.log(admin.getId(), approve ? "ORGANIZATION_VERIFIED" : "ORGANIZATION_REJECTED", "Organization", id, "{\"comments\":\"" + comments + "\"}");
        return ResponseEntity.ok().build();
    }
}
