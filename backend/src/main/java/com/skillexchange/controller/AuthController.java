package com.skillexchange.controller;

import com.skillexchange.dto.*;
import com.skillexchange.model.User;
import com.skillexchange.security.JwtTokenProvider;
import com.skillexchange.service.AuthService;
import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<?>> register(@Valid @RequestBody RegisterRequest request) {
        log.info("Register request for email: {}", request.getEmail());

        if (!request.getPassword().equals(request.getConfirmPassword())) {
            log.warn("Password mismatch for email: {}", request.getEmail());
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, "Passwords do not match"));
        }

        try {
            User user = authService.registerUser(request);
            log.info("User registered successfully: {}", request.getEmail());
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(new ApiResponse<>(true, "User registered successfully", user));
        } catch (RuntimeException e) {
            log.error("Registration error for email: {} - {}", request.getEmail(), e.getMessage());
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        } catch (Exception e) {
            log.error("Unexpected error during registration: ", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, "Server error: " + e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<?>> login(@Valid @RequestBody LoginRequest request) {
        log.info("Login request for email: {}", request.getEmail());

        try {
            User user = authService.authenticateUser(request.getEmail(), request.getPassword());

            String token = jwtTokenProvider.generateToken(user.getEmail(), user.getId(), user.getRole());
            String refreshToken = jwtTokenProvider.generateRefreshToken(user.getEmail());

            AuthResponseDTO authResponse = new AuthResponseDTO(
                    token,
                    refreshToken,
                    user.getId(),
                    user.getEmail(),
                    user.getName(),
                    user.getRole(),
                    86400000L
            );

            log.info("User logged in successfully: {}", request.getEmail());
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "Login successful", authResponse));
        } catch (RuntimeException e) {
            log.error("Login error for email: {} - {}", request.getEmail(), e.getMessage());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new ApiResponse<>(false, "Invalid email or password"));
        } catch (Exception e) {
            log.error("Unexpected error during login: ", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, "Server error: " + e.getMessage()));
        }
    }

    @PostMapping("/refresh-token")
    public ResponseEntity<ApiResponse<?>> refreshToken(@RequestHeader("Authorization") String token) {
        log.info("Refresh token request");

        if (token != null && token.startsWith("Bearer ")) {
            token = token.substring(7);
        }

        try {
            if (jwtTokenProvider.validateJwtToken(token)) {
                String email = jwtTokenProvider.getEmailFromJwtToken(token);
                User user = authService.getUserByEmail(email);

                String newToken = jwtTokenProvider.generateToken(user.getEmail(), user.getId(), user.getRole());
                String refreshTokenNew = jwtTokenProvider.generateRefreshToken(user.getEmail());

                AuthResponseDTO authResponse = new AuthResponseDTO(
                        newToken,
                        refreshTokenNew,
                        user.getId(),
                        user.getEmail(),
                        user.getName(),
                        user.getRole(),
                        86400000L
                );

                log.info("Token refreshed for email: {}", email);
                return ResponseEntity.ok()
                        .body(new ApiResponse<>(true, "Token refreshed successfully", authResponse));
            }
        } catch (RuntimeException e) {
            log.error("Error refreshing token: ", e);
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(new ApiResponse<>(false, "Invalid token"));
    }

    @GetMapping("/validate")
    public ResponseEntity<ApiResponse<?>> validateToken(@RequestHeader("Authorization") String token) {
        if (token != null && token.startsWith("Bearer ")) {
            token = token.substring(7);
        }

        if (jwtTokenProvider.validateJwtToken(token)) {
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "Token is valid"));
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(new ApiResponse<>(false, "Invalid token"));
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<?>> getCurrentUser(@RequestHeader("Authorization") String token) {
        if (token != null && token.startsWith("Bearer ")) {
            token = token.substring(7);
        }

        if (jwtTokenProvider.validateJwtToken(token)) {
            String email = jwtTokenProvider.getEmailFromJwtToken(token);
            User user = authService.getUserByEmail(email);
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "User fetched successfully", user));
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(new ApiResponse<>(false, "Invalid token"));
    }
}