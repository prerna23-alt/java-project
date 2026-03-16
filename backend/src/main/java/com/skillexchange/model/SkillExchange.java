package com.skillexchange.model;

import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "skillExchanges")
public class SkillExchange {
    @Id
    private String id;
    
    private String requesterId;
    
    private String providerId;
    
    private String skillRequested;
    
    private String skillOffered;
    
    private String description;
    
    private String exchangeMode; // VIDEO_CALL, CHAT, DOCUMENTS, IN_PERSON
    
    private LocalDateTime proposedStartDate;
    
    private LocalDateTime proposedEndDate;
    
    private int durationInDays;
    
    private String status; // PENDING, AGREED, IN_PROGRESS, COMPLETED, REJECTED
    
    private boolean requesterAgreed = false;
    
    private boolean providerAgreed = false;
    
    private String verificationStatus; // VERIFIED, NOT_VERIFIED, PENDING
    
    private LocalDateTime createdAt;
    
    private LocalDateTime updatedAt;
    
    private LocalDateTime agreedAt;
    
    private LocalDateTime completedAt;
    
    private String knowledgeRepositoryId;
    
    private String feedback;
    
    private double rating = 0.0;
}