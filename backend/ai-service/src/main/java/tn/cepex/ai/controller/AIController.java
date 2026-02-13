package tn.cepex.ai.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.cepex.ai.service.AIService;
import tn.cepex.ai.service.MatchingService;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AIController {

    private final AIService aiService;
    private final MatchingService matchingService;

    @PostMapping("/insight")
    public ResponseEntity<String> getInsight(@RequestBody String query) {
        return ResponseEntity.ok(aiService.generateNegotiationInsight(query));
    }

    @GetMapping("/match")
    public ResponseEntity<String> matchPartners(@RequestParam String query) {
        return ResponseEntity.ok(matchingService.findSimilarPartners(query));
    }
}
