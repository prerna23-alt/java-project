package com.skillexchange.model;

import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "admin")
public class Admin {
    @Id
    private String id;
    
    @Indexed(unique = true)
    private String email;
    
    private String passwordHash;
    
    private String name;
    
    private String role; // SUPER_ADMIN, MODERATOR
    
    private boolean active = true;
    
    private LocalDateTime createdAt;
    
    private LocalDateTime lastLogin;
    
    private LocalDateTime updatedAt;
    
    private int totalUsersMonitored = 0;
    
    private int totalActionsPerformed = 0;
}