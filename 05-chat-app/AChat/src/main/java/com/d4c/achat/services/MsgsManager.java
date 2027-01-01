package com.d4c.achat.services;

import com.d4c.achat.components.Message;
import com.d4c.achat.records.GetMessageRecord;
import com.d4c.achat.records.SentMessageRecord;
import com.d4c.achat.storage.MessagesStorage;
import org.springframework.stereotype.Service;

import java.util.LinkedList;
import java.util.List;


@Service
public class MsgsManager {
    private final MessagesStorage msgStorage;

    public MsgsManager(MessagesStorage msgStorage) {
        this.msgStorage = msgStorage;
    }

    public Message addNewMessage(SentMessageRecord msgRecord) {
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

    public List<GetMessageRecord> loadAllMessage() {
        List<GetMessageRecord> msgs = new LinkedList<>();
        for (Message msg: this.msgStorage.getMessageStorage().values()) {
            msgs.add(new GetMessageRecord(msg.getType(), msg.getMessage(), msg.getDate()));
        }
        return msgs;
    }
}
