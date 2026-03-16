package com.skillexchange.model;

import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "queries")
public class Query {
    @Id
    private String id;
    
    private String userId;
    
    private String title;
    
    private String description;
    
    private String category;
    
    private String status; // OPEN, IN_PROGRESS, RESOLVED, CLOSED
    
    private List<String> tags;
    
    private LocalDateTime createdAt;
    
    private LocalDateTime updatedAt;
    
    private LocalDateTime closedAt;
    
    private List<QueryResponse> responses;
    
    private String resolvedBy; // User ID
    
    private double priority = 5.0; // 1-10 scale
    
    private int views = 0;
    
    private int upvotes = 0;
}

@Data
@NoArgsConstructor
@AllArgsConstructor
class QueryResponse {
    private String id;
    private String userId;
    private String content;
    private LocalDateTime createdAt;
    private int likes = 0;
    private boolean isAcceptedSolution = false;
}