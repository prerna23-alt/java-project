package com.skillexchange.controller;

import com.skillexchange.dto.ApiResponse;
import com.skillexchange.dto.AuthResponseDTO;
import com.skillexchange.dto.LoginRequest;
import com.skillexchange.model.Admin;
import com.skillexchange.model.Query;
import com.skillexchange.model.SkillExchange;
import com.skillexchange.model.User;
import com.skillexchange.security.JwtTokenProvider;
import com.skillexchange.service.AdminService;
import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class AdminController {

    @Autowired
    private AdminService adminService;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<?>> adminLogin(@Valid @RequestBody LoginRequest request) {
        log.info("Admin login request for email: {}", request.getEmail());

        try {
            Admin admin = adminService.authenticateAdmin(request.getEmail(), request.getPassword());

            String token = jwtTokenProvider.generateToken(admin.getEmail(), admin.getId(), "ADMIN");
            String refreshToken = jwtTokenProvider.generateRefreshToken(admin.getEmail());

            AuthResponseDTO authResponse = new AuthResponseDTO(
                    token,
                    refreshToken,
                    admin.getId(),
                    admin.getEmail(),
                    admin.getName(),
                    "ADMIN",
                    86400000L
            );

            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "Admin login successful", authResponse));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new ApiResponse<>(false, "Invalid admin credentials"));
        }
    }

    @GetMapping("/users")
    public ResponseEntity<ApiResponse<?>> getAllUsers() {
        try {
            List<User> users = adminService.getAllUsers();
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "All users fetched", users));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @GetMapping("/queries")
    public ResponseEntity<ApiResponse<?>> getAllQueries() {
        try {
            List<Query> queries = adminService.getAllQueries();
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "All queries fetched", queries));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @GetMapping("/skill-exchanges")
    public ResponseEntity<ApiResponse<?>> getAllSkillExchanges() {
        try {
            List<SkillExchange> exchanges = adminService.getAllSkillExchanges();
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "All skill exchanges fetched", exchanges));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @PutMapping("/verify-exchange/{exchangeId}")
    public ResponseEntity<ApiResponse<?>> verifySkillExchange(@PathVariable String exchangeId) {
        try {
            SkillExchange exchange = adminService.verifySkillExchange(exchangeId);
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "Skill exchange verified", exchange));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @PutMapping("/deactivate-user/{userId}")
    public ResponseEntity<ApiResponse<?>> deactivateUser(@PathVariable String userId) {
        try {
            adminService.deactivateUser(userId);
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "User deactivated successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @PutMapping("/activate-user/{userId}")
    public ResponseEntity<ApiResponse<?>> activateUser(@PathVariable String userId) {
        try {
            adminService.activateUser(userId);
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "User activated successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @PutMapping("/resolve-query/{queryId}")
    public ResponseEntity<ApiResponse<?>> resolveQuery(
            @PathVariable String queryId,
            @RequestParam String resolvedBy) {
        try {
            Query query = adminService.resolveQuery(queryId, resolvedBy);
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "Query resolved successfully", query));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }
}