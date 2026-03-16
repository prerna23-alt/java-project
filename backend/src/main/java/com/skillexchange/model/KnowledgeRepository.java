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
@Document(collection = "knowledgeRepository")
public class KnowledgeRepository {
    @Id
    private String id;
    
    private String ownerId;
    
    private String title;
    
    private String description;
    
    private List<FileDocument> documents;
    
    private List<String> tags;
    
    private String category;
    
    private boolean isPublic = true;
    
    private LocalDateTime createdAt;
    
    private LocalDateTime updatedAt;
    
    private int downloads = 0;
    
    private int likes = 0;
    
    private List<String> sharedWith; // User IDs
}

@Data
@NoArgsConstructor
@AllArgsConstructor
class FileDocument {
    private String id;
    private String fileName;
    private String fileUrl;
    private String fileType;
    private long fileSize;
    private LocalDateTime uploadedAt;
}