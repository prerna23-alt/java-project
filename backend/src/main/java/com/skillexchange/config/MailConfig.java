package com.skillexchange.config;

import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Configuration;

@Configuration
@ConditionalOnProperty(name = "spring.mail.host")
public class MailConfig {
    // Mail configuration is auto-configured by Spring Boot
    // This class can be used for custom mail configurations if needed
}