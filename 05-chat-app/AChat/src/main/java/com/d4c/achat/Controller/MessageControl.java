package com.d4c.achat.Controller;

import com.d4c.achat.components.Message;
import com.d4c.achat.records.MessageRecord;
import com.d4c.achat.services.MsgsManager;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class MessageControl {

    private final MsgsManager msgsManager;

    public MessageControl(MsgsManager msgsManager) {
        this.msgsManager = msgsManager;
    }

    @PostMapping("/sent-message")
    public ResponseEntity<?> sendMessage(@Valid @RequestBody MessageRecord message) {
        Message msg = this.msgsManager.addNewMessage(message);
        if (msg == null) ResponseEntity.badRequest().build();
        return ResponseEntity.ok(msg);
    }
}
