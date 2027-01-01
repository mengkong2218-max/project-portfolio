package com.d4c.achat.Controller;

import com.d4c.achat.components.Message;
import com.d4c.achat.records.GetMessageRecord;
import com.d4c.achat.records.SentMessageRecord;
import com.d4c.achat.services.MsgsManager;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class MessageControl {

    private final MsgsManager msgsManager;

    public MessageControl(MsgsManager msgsManager) {
        this.msgsManager = msgsManager;
    }

    @PostMapping("/sent-message")
    public ResponseEntity<?> sendMessage(@Valid @RequestBody SentMessageRecord message) {
        Message msg = this.msgsManager.addNewMessage(message);
        if (msg == null) return ResponseEntity.badRequest().build();
        return ResponseEntity.ok(msg);
    }

    @GetMapping("/load-message")
    public ResponseEntity<List<GetMessageRecord>> loadMessage() {
        return ResponseEntity.ok(msgsManager.loadAllMessage());
    }
}
