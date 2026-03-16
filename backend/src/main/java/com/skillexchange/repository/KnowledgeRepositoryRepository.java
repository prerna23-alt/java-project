package com.skillexchange.repository;

import com.skillexchange.model.KnowledgeRepository;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface KnowledgeRepositoryRepository extends MongoRepository<KnowledgeRepository, String> {
    List<KnowledgeRepository> findByOwnerId(String ownerId);
    List<KnowledgeRepository> findByIsPublicTrue();
}