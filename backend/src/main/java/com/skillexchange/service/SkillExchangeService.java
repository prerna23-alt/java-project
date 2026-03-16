package com.skillexchange.service;

import com.skillexchange.model.SkillExchange;
import com.skillexchange.repository.SkillExchangeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class SkillExchangeService {

    @Autowired
    private SkillExchangeRepository skillExchangeRepository;

    public SkillExchange createSkillExchange(SkillExchange skillExchange) {
        skillExchange.setCreatedAt(LocalDateTime.now());
        skillExchange.setUpdatedAt(LocalDateTime.now());
        skillExchange.setStatus("PENDING");
        skillExchange.setVerificationStatus("PENDING");
        return skillExchangeRepository.save(skillExchange);
    }

    public SkillExchange getSkillExchangeById(String id) {
        return skillExchangeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Skill exchange not found"));
    }

    public List<SkillExchange> getByRequesterId(String requesterId) {
        return skillExchangeRepository.findByRequesterId(requesterId);
    }

    public List<SkillExchange> getByProviderId(String providerId) {
        return skillExchangeRepository.findByProviderId(providerId);
    }

    public List<SkillExchange> getByStatus(String status) {
        return skillExchangeRepository.findByStatus(status);
    }

    public SkillExchange acceptExchange(String id, String userId) {
        SkillExchange exchange = getSkillExchangeById(id);

        if (exchange.getRequesterId().equals(userId)) {
            exchange.setRequesterAgreed(true);
        } else if (exchange.getProviderId().equals(userId)) {
            exchange.setProviderAgreed(true);
        } else {
            throw new RuntimeException("User not authorized to accept this exchange");
        }

        // If both agreed, update status
        if (exchange.isRequesterAgreed() && exchange.isProviderAgreed()) {
            exchange.setStatus("AGREED");
            exchange.setAgreedAt(LocalDateTime.now());
        }

        exchange.setUpdatedAt(LocalDateTime.now());
        return skillExchangeRepository.save(exchange);
    }

    public SkillExchange rejectExchange(String id) {
        SkillExchange exchange = getSkillExchangeById(id);
        exchange.setStatus("REJECTED");
        exchange.setUpdatedAt(LocalDateTime.now());
        return skillExchangeRepository.save(exchange);
    }

    public SkillExchange completeExchange(String id) {
        SkillExchange exchange = getSkillExchangeById(id);
        exchange.setStatus("COMPLETED");
        exchange.setCompletedAt(LocalDateTime.now());
        exchange.setUpdatedAt(LocalDateTime.now());
        return skillExchangeRepository.save(exchange);
    }

    public List<SkillExchange> getAllSkillExchanges() {
        return skillExchangeRepository.findAll();
    }
}