package com.jmind.ai;

import jakarta.annotation.PostConstruct;
import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

@Service
public class DocumentService {

    private final VectorStore vectorStore;

    @Value("classpath:company-policy.txt")
    private Resource policyResource;

    public DocumentService(VectorStore vectorStore) {
        this.vectorStore = vectorStore;
    }

    @PostConstruct
    public void loadDocumentIntoVectorStore() {
        try {
            if (policyResource == null || !policyResource.exists()) {
                System.out.println("No policy document found at classpath:company-policy.txt. Skipping document loading.");
                return;
            }

            String content = new String(policyResource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
            List<Document> documents = new ArrayList<>();

            for (String section : content.split("\\r?\\n\\s*\\r?\\n")) {
                String normalized = section.trim();
                if (!normalized.isEmpty()) {
                    documents.add(new Document(normalized));
                }
            }

            if (!documents.isEmpty()) {
                vectorStore.add(documents);
                System.out.println("RAG: Successfully loaded " + documents.size() + " sections into VectorStore.");
            }
        } catch (Exception e) {
            System.err.println("Document loading bypassed: " + e.getMessage());
        }
    }
}