package com.skillexchange.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired(required = false)
    private JavaMailSender mailSender;

    public void sendWelcomeEmail(String email, String userName) {
        if (mailSender == null) {
            System.out.println("Mail sender not configured. Email not sent to: " + email);
            return;
        }

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Welcome to Query2Skill Platform!");
        message.setText("Hello " + userName + ",\n\n" +
                "Welcome to Query2Skill! We're excited to have you join our community.\n\n" +
                "You can now:\n" +
                "- Ask technical queries\n" +
                "- Exchange skills with other community members\n" +
                "- Share knowledge resources\n\n" +
                "Start exploring now!\n\n" +
                "Best regards,\nQuery2Skill Team");

        try {
            mailSender.send(message);
            System.out.println("Welcome email sent to: " + email);
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
        }
    }

    public void sendSkillExchangeNotification(String email, String exchangerName) {
        if (mailSender == null) {
            System.out.println("Mail sender not configured. Email not sent to: " + email);
            return;
        }

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("New Skill Exchange Request!");
        message.setText("Hello,\n\n" +
                exchangerName + " has requested a skill exchange with you.\n\n" +
                "Check your dashboard to view and accept the request.\n\n" +
                "Best regards,\nQuery2Skill Team");

        try {
            mailSender.send(message);
            System.out.println("Skill exchange notification sent to: " + email);
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
        }
    }

    public void sendQueryResponseNotification(String email, String queryTitle) {
        if (mailSender == null) {
            System.out.println("Mail sender not configured. Email not sent to: " + email);
            return;
        }

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("New Response to Your Query!");
        message.setText("Hello,\n\n" +
                "Someone has provided a response to your query: " + queryTitle + "\n\n" +
                "Check your dashboard to view the response.\n\n" +
                "Best regards,\nQuery2Skill Team");

        try {
            mailSender.send(message);
            System.out.println("Query response notification sent to: " + email);
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
        }
    }
}