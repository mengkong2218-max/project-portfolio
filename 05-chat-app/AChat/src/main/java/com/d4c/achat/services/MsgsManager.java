package com.d4c.achat.services;

import com.d4c.achat.components.Message;
import com.d4c.achat.records.MessageRecord;
import com.d4c.achat.storage.MessagesStorage;
import org.springframework.stereotype.Service;

@Service
public class MsgsManager {
    private final MessagesStorage msgStorage;

    public MsgsManager(MessagesStorage msgStorage) {
        this.msgStorage = msgStorage;
    }

    public Message addNewMessage(MessageRecord msgRecord) {
        if (msgRecord == null) return null;
        Message msg = new Message();
        msgStorage.increaseId();
        msg.setId(msgStorage.getId());
        msg.setType(msgRecord.type());
        msg.setMessage(msgRecord.message());
        msg.setDate(Time.getISODate());
        msgStorage.addNewMessage(msg);
        return msg;
    }
}
