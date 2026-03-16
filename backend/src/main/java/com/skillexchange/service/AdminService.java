package com.skillexchange.service;

import com.skillexchange.model.Admin;
import com.skillexchange.model.Query;
import com.skillexchange.model.SkillExchange;
import com.skillexchange.model.User;
import com.skillexchange.repository.AdminRepository;
import com.skillexchange.repository.QueryRepository;
import com.skillexchange.repository.SkillExchangeRepository;
import com.skillexchange.repository.UserRepository;
import com.skillexchange.security.PasswordEncoderUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class AdminService {

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private QueryRepository queryRepository;

    @Autowired
    private SkillExchangeRepository skillExchangeRepository;

    @Autowired
    private PasswordEncoderUtil passwordEncoderUtil;

    public Admin authenticateAdmin(String email, String password) {
        Optional<Admin> adminOpt = adminRepository.findByEmail(email);
        
        if (adminOpt.isEmpty()) {
            throw new RuntimeException("Admin not found");
        }

        Admin admin = adminOpt.get();

        if (!admin.isActive()) {
            throw new RuntimeException("Admin account is inactive");
        }

        if (!passwordEncoderUtil.matches(password, admin.getPasswordHash())) {
            throw new RuntimeException("Invalid password");
        }

        admin.setLastLogin(LocalDateTime.now());
        return adminRepository.save(admin);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public List<Query> getAllQueries() {
        return queryRepository.findAll();
    }

    public List<SkillExchange> getAllSkillExchanges() {
        return skillExchangeRepository.findAll();
    }

    public SkillExchange verifySkillExchange(String exchangeId) {
        SkillExchange exchange = skillExchangeRepository.findById(exchangeId)
                .orElseThrow(() -> new RuntimeException("Skill exchange not found"));

        exchange.setVerificationStatus("VERIFIED");
        exchange.setUpdatedAt(LocalDateTime.now());

        List<Admin> admins = adminRepository.findAll();
        if (!admins.isEmpty()) {
            Admin admin = admins.get(0);
            admin.setTotalActionsPerformed(admin.getTotalActionsPerformed() + 1);
            adminRepository.save(admin);
        }

        return skillExchangeRepository.save(exchange);
    }

    public void deactivateUser(String userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setActive(false);
        user.setUpdatedAt(LocalDateTime.now());
        userRepository.save(user);
    }

    public void activateUser(String userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setActive(true);
        user.setUpdatedAt(LocalDateTime.now());
        userRepository.save(user);
    }

    public Query resolveQuery(String queryId, String resolvedBy) {
        Query query = queryRepository.findById(queryId)
                .orElseThrow(() -> new RuntimeException("Query not found"));

        query.setStatus("RESOLVED");
        query.setResolvedBy(resolvedBy);
        query.setUpdatedAt(LocalDateTime.now());

        return queryRepository.save(query);
    }
}