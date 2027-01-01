package com.d4c.achat.records;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record GetMessageRecord(
        @NotBlank @Pattern(regexp = "sent|received") String type,
        @NotBlank String message,
        @NotBlank String date) {
}
