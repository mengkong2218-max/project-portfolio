package com.d4c.achat.storage;

import com.d4c.achat.components.Message;

import java.util.LinkedHashMap;
import java.util.Map;

public class MessagesStorage {
    private final Map<Integer, Message> msgStorage = new LinkedHashMap<>();
}
