package com.skillexchange.controller;

import com.skillexchange.dto.ApiResponse;
import com.skillexchange.model.Query;
import com.skillexchange.service.QueryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/queries")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class QueryController {

    @Autowired
    private QueryService queryService;

    @PostMapping
    public ResponseEntity<ApiResponse<?>> createQuery(
            @RequestHeader("Authorization") String token,
            @RequestBody Query query) {
        try {
            Query createdQuery = queryService.createQuery(query);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(new ApiResponse<>(true, "Query created successfully", createdQuery));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @GetMapping
    public ResponseEntity<ApiResponse<?>> getAllQueries(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String status) {
        try {
            List<Query> queries = queryService.getAllQueries(page, size, status);
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "Queries fetched successfully", queries));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<?>> getQueryById(@PathVariable String id) {
        try {
            Query query = queryService.getQueryById(id);
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "Query fetched successfully", query));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ApiResponse<>(false, "Query not found"));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<?>> updateQuery(
            @PathVariable String id,
            @RequestBody Query query) {
        try {
            Query updatedQuery = queryService.updateQuery(id, query);
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "Query updated successfully", updatedQuery));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<?>> deleteQuery(@PathVariable String id) {
        try {
            queryService.deleteQuery(id);
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "Query deleted successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @PutMapping("/{id}/close")
    public ResponseEntity<ApiResponse<?>> closeQuery(@PathVariable String id) {
        try {
            Query closedQuery = queryService.closeQuery(id);
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "Query closed successfully", closedQuery));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<?>> getQueriesByUser(@PathVariable String userId) {
        try {
            List<Query> queries = queryService.getQueriesByUser(userId);
            return ResponseEntity.ok()
                    .body(new ApiResponse<>(true, "User queries fetched successfully", queries));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, e.getMessage()));
        }
    }
}