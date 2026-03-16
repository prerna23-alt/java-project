package com.skillexchange.repository;

import com.skillexchange.model.SkillExchange;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface SkillExchangeRepository extends MongoRepository<SkillExchange, String> {
    List<SkillExchange> findByRequesterId(String requesterId);
    List<SkillExchange> findByProviderId(String providerId);
    List<SkillExchange> findByStatus(String status);
}