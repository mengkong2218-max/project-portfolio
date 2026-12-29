package com.d4c.achat.services;

import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class Time {
    static public String getISODate() {
        return Instant.now().toString();
    }
}
