package com.skillexchange.config;

import com.skillexchange.model.Admin;
import com.skillexchange.repository.AdminRepository;
import com.skillexchange.security.PasswordEncoderUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private PasswordEncoderUtil passwordEncoderUtil;

    @Override
    public void run(String... args) throws Exception {
        // Check if admins already exist
        if (adminRepository.count() == 0) {
            // Create first admin
            Admin admin1 = new Admin();
            admin1.setEmail("prachi.p.pawar2401@gmail.com");
            admin1.setName("Prachi Pawar");
            admin1.setPasswordHash(passwordEncoderUtil.encode("Admin@007"));
            admin1.setRole("SUPER_ADMIN");
            admin1.setActive(true);
            admin1.setCreatedAt(LocalDateTime.now());
            admin1.setUpdatedAt(LocalDateTime.now());
            adminRepository.save(admin1);

            // Create second admin
            Admin admin2 = new Admin();
            admin2.setEmail("shradhadhumal08@gmail.com");
            admin2.setName("Shradha Dhumal");
            admin2.setPasswordHash(passwordEncoderUtil.encode("Admin@007"));
            admin2.setRole("SUPER_ADMIN");
            admin2.setActive(true);
            admin2.setCreatedAt(LocalDateTime.now());
            admin2.setUpdatedAt(LocalDateTime.now());
            adminRepository.save(admin2);

            System.out.println("✅ Admin accounts created successfully!");
        }
    }
}