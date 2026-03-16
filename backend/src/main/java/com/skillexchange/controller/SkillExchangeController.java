package com.skillexchange.controller;

import com.skillexchange.dto.ApiResponse;
import com.skillexchange.model.SkillExchange;
import com.skillexchange.service.SkillExchangeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/skill-exchanges")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class SkillExchangeController {

    @Autowired
    private SkillExchangeService skillExchangeService;

    @PostMapping
    public ResponseEntity<ApiResponse<?>> createSkillExchange(
            @RequestHeader("Authorization") String token,
            @RequestBody SkillExchange skillExchange) {
        try {
            SkillExchange created = skillExchangeService.createSkillExchange(skillExchange);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(new ApiResponse<>(true, "Skill exchange created successfully", created));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @GetMapping
    public ResponseEntity<ApiResponse<?>> getAllSkillExchanges() {
        try {
            List<SkillExchange> exchanges = skillExchangeService.getAllSkillExchanges();
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "Skill exchanges fetched successfully", exchanges));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<?>> getSkillExchangeById(@PathVariable String id) {
        try {
            SkillExchange exchange = skillExchangeService.getSkillExchangeById(id);
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "Skill exchange fetched successfully", exchange));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/{id}/accept")
    public ResponseEntity<ApiResponse<?>> acceptExchange(
            @PathVariable String id,
            @RequestHeader("Authorization") String token) {
        try {
            // Extract user ID from token
            String userId = "userId"; // In real app, extract from JWT token
            SkillExchange exchange = skillExchangeService.acceptExchange(id, userId);
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "Exchange accepted successfully", exchange));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<ApiResponse<?>> rejectExchange(@PathVariable String id) {
        try {
            SkillExchange exchange = skillExchangeService.rejectExchange(id);
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "Exchange rejected successfully", exchange));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @PutMapping("/{id}/complete")
    public ResponseEntity<ApiResponse<?>> completeExchange(@PathVariable String id) {
        try {
            SkillExchange exchange = skillExchangeService.completeExchange(id);
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "Exchange completed successfully", exchange));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @GetMapping("/requester/{requesterId}")
    public ResponseEntity<ApiResponse<?>> getByRequesterId(@PathVariable String requesterId) {
        try {
            List<SkillExchange> exchanges = skillExchangeService.getByRequesterId(requesterId);
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "Requester exchanges fetched", exchanges));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @GetMapping("/provider/{providerId}")
    public ResponseEntity<ApiResponse<?>> getByProviderId(@PathVariable String providerId) {
        try {
            List<SkillExchange> exchanges = skillExchangeService.getByProviderId(providerId);
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "Provider exchanges fetched", exchanges));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }
}