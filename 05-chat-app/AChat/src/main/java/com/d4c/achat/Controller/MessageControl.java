package com.d4c.achat.Controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class MessageControl {

    @PostMapping("/sent-message")
    public ResponseEntity<?> sendMessage(@RequestBody String message) {
        return ResponseEntity.ok("Okay");
    }
}
