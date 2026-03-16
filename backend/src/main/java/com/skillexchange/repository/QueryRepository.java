package com.skillexchange.repository;

import com.skillexchange.model.Query;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface QueryRepository extends MongoRepository<Query, String> {
    List<Query> findByUserId(String userId);
    List<Query> findByStatus(String status);
    List<Query> findByCategory(String category);
}