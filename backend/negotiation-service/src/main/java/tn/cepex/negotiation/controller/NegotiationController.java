package tn.cepex.negotiation.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import tn.cepex.negotiation.entity.Negotiation;
import tn.cepex.negotiation.entity.Offer;
import tn.cepex.negotiation.entity.Message;
import tn.cepex.negotiation.entity.User;
import tn.cepex.negotiation.repository.NegotiationRepository;
import tn.cepex.negotiation.repository.OfferRepository;
import tn.cepex.negotiation.repository.MessageRepository;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/negotiations")
@RequiredArgsConstructor
public class NegotiationController {

    private final NegotiationRepository repository;
    private final OfferRepository offerRepository;
    private final MessageRepository messageRepository;
    private final SimpMessagingTemplate messagingTemplate;

    @PostMapping("/initiate")
    public ResponseEntity<Negotiation> initiateNegotiation(@RequestBody Negotiation negotiation, @AuthenticationPrincipal User user) {
        negotiation.setSupplierOrgId(user.getOrganization().getId());
        negotiation.setStatus("INITIATED");
        Negotiation saved = repository.save(negotiation);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Negotiation> getNegotiation(@PathVariable UUID id) {
        return ResponseEntity.ok(repository.findById(id).orElseThrow());
    }

    @PostMapping("/{id}/offers")
    public ResponseEntity<Offer> submitOffer(@PathVariable UUID id, @RequestBody Offer offer, @AuthenticationPrincipal User user) {
        offer.setNegotiationId(id);
        offer.setOfferedByOrgId(user.getOrganization().getId());
        offer.setStatus("PENDING");
        Offer saved = offerRepository.save(offer);

        Negotiation neg = repository.findById(id).orElseThrow();
        neg.setCurrentOfferId(saved.getId());
        neg.setStatus("IN_PROGRESS");
        repository.save(neg);

        messagingTemplate.convertAndSend("/topic/negotiation/" + id, saved);
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/{id}/messages")
    public ResponseEntity<Message> sendMessage(@PathVariable UUID id, @RequestBody Message message, @AuthenticationPrincipal User user) {
        message.setNegotiationId(id);
        message.setSenderUserId(user.getId());
        Message saved = messageRepository.save(message);

        messagingTemplate.convertAndSend("/topic/negotiation/" + id + "/messages", saved);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/{id}/history")
    public ResponseEntity<List<Offer>> getOfferHistory(@PathVariable UUID id) {
        return ResponseEntity.ok(offerRepository.findByNegotiationId(id));
    }

    @GetMapping("/{id}/messages")
    public ResponseEntity<List<Message>> getMessages(@PathVariable UUID id) {
        return ResponseEntity.ok(messageRepository.findByNegotiationIdOrderByCreatedAtAsc(id));
    }
}
