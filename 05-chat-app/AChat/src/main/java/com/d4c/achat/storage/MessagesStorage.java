package com.d4c.achat.storage;

import com.d4c.achat.components.Message;
import org.springframework.stereotype.Component;

import java.util.LinkedHashMap;
import java.util.Map;

@Component
public class MessagesStorage {
    private final Map<Integer, Message> msgStorage = new LinkedHashMap<>();
    private int id = 0;

    public Map<Integer, Message> getMessageStorage() {
        return this.msgStorage;
    }

    public void increaseId() {
        this.id += 1;
    }

    public int getId() {
        return this.id;
    }
    public void addNewMessage(Message msg) {
        msgStorage.put(this.id, msg);
    }

    public void deleteMessage(int id) {
        msgStorage.remove(id);
    }

    public Message getMessageByMessageID(int id) {
        return msgStorage.get(id);
    }
}
