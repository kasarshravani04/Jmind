

package com.jmind.ai;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.SearchRequest;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "*")
public class ChatController {

    private final ChatClient chatClient;
    private final VectorStore vectorStore;

    public ChatController(ChatClient.Builder chatClientBuilder, EmployeeService employeeService, VectorStore vectorStore) {
        this.vectorStore = vectorStore;
        this.chatClient = chatClientBuilder
                .defaultTools(employeeService)
                .build();
    }

    @PostMapping
    public String chat(@RequestBody String userMessage) {
        // 1. Retrieve relevant policy context from VectorStore (RAG)
        List<Document> similarDocuments = vectorStore.similaritySearch(
                SearchRequest.builder().query(userMessage).topK(3).build()
        );

        String context = similarDocuments.stream()
                .map(Document::getText)
                .collect(Collectors.joining("\n"));

        // 2. Query LLM with both user question and retrieved RAG context
        return chatClient.prompt()
                .system("You are J-Mind, an AI assistant. Answer using the provided context if applicable:\n" + context)
                .user(userMessage)
                .call()
                .content();
    }
}