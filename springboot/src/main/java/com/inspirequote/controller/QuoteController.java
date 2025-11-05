package com.inspirequote.controller;

import com.inspirequote.entity.Quote;
import com.inspirequote.service.QuoteService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@Validated
public class QuoteController {

    private final QuoteService service;

    public QuoteController(QuoteService service) {
        this.service = service;
    }

    @GetMapping("/quote/daily")
    public ResponseEntity<?> getDailyQuote() {
        try {
            return ResponseEntity.ok(service.getDailyQuote());
        } catch (IllegalStateException ex) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("message", ex.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", "Server error", "error", e.getMessage()));
        }
    }

    @GetMapping("/quote/random")
    public ResponseEntity<?> getRandomQuote() {
        try {
            return ResponseEntity.ok(service.getRandomQuote());
        } catch (IllegalStateException ex) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("message", ex.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", "Server error", "error", e.getMessage()));
        }
    }

    @GetMapping("/quotes")
    public List<Quote> getAllQuotes(@RequestParam(name = "category", required = false) String category,
                                    @RequestParam(name = "search", required = false) String search) {
        return service.getAllQuotes(category, search);
    }

    @GetMapping("/quotes/{id}")
    public ResponseEntity<?> getQuoteById(@PathVariable Long id) {
        return service.getById(id)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("message", "Quote not found")));
    }

    public record QuoteRequest(@NotBlank String author, @NotBlank String text, @NotBlank String category) { }

    @PostMapping("/quotes")
    public ResponseEntity<?> createQuote(@Valid @RequestBody QuoteRequest req) {
        Quote q = new Quote();
        q.setAuthor(req.author());
        q.setText(req.text());
        q.setCategory(req.category());
        Quote saved = service.create(q);
        Map<String, Object> body = new HashMap<>();
        body.put("message", "Quote created successfully");
        body.put("quote", saved);
        return ResponseEntity.status(HttpStatus.CREATED).body(body);
    }

    @PutMapping("/quotes/{id}")
    public ResponseEntity<?> updateQuote(@PathVariable Long id, @Valid @RequestBody QuoteRequest req) {
        Quote q = new Quote();
        q.setAuthor(req.author());
        q.setText(req.text());
        q.setCategory(req.category());
        return service.update(id, q)
                .<ResponseEntity<?>>map(updated -> ResponseEntity.ok(Map.of("message", "Quote updated successfully", "quote", updated)))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Quote not found")));
    }

    @DeleteMapping("/quotes/{id}")
    public ResponseEntity<?> deleteQuote(@PathVariable Long id) {
        boolean deleted = service.delete(id);
        if (!deleted) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Quote not found"));
        }
        return ResponseEntity.ok(Map.of("message", "Quote deleted successfully"));
    }

    @GetMapping("/categories")
    public List<String> getCategories() {
        return service.getCategories();
    }

    @GetMapping("/health")
    public Map<String, Object> health() {
        return Map.of("status", "ok", "message", "InspireQuote Spring Boot API is running");
    }

    @GetMapping("/debug/count")
    public Map<String, Object> count() {
        long c = service.getAllQuotes(null, null).size();
        return Map.of("count", c);
    }
}
