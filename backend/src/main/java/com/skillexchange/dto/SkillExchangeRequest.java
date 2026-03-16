package com.skillexchange.dto;

import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SkillExchangeRequest {
    @NotBlank(message = "Skill requested is required")
    private String skillRequested;
    
    @NotBlank(message = "Skill offered is required")
    private String skillOffered;
    
    private String description;
    
    @NotBlank(message = "Exchange mode is required")
    private String exchangeMode;
    
    private LocalDateTime proposedStartDate;
    
    private LocalDateTime proposedEndDate;
    
    private int durationInDays;
}