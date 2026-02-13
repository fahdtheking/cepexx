package tn.cepex.negotiation.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import tn.cepex.negotiation.entity.Tender;
import tn.cepex.negotiation.entity.User;
import tn.cepex.negotiation.repository.TenderRepository;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/tenders")
@RequiredArgsConstructor
public class TenderController {

    private final TenderRepository repository;

    @PostMapping
    public ResponseEntity<Tender> createTender(@RequestBody Tender tender, @AuthenticationPrincipal User user) {
        tender.setBuyerOrgId(user.getOrganization().getId());
        tender.setStatus("PUBLISHED");
        return ResponseEntity.ok(repository.save(tender));
    }

    @GetMapping
    public ResponseEntity<List<Tender>> getAllTenders() {
        return ResponseEntity.ok(repository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Tender> getTender(@PathVariable UUID id) {
        return ResponseEntity.ok(repository.findById(id).orElseThrow());
    }
}
