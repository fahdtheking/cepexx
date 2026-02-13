package tn.cepex.ai.service;

import dev.langchain4j.model.chat.ChatLanguageModel;
import dev.langchain4j.model.ollama.OllamaChatModel;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AIService {

    @Value("${application.ai.ollama.url:http://localhost:11434}")
    private String ollamaUrl;

    @Value("${application.ai.ollama.model:llama3.1}")
    private String modelName;

    private ChatLanguageModel chatModel;

    private ChatLanguageModel getChatModel() {
        if (chatModel == null) {
            try {
                chatModel = OllamaChatModel.builder()
                        .baseUrl(ollamaUrl)
                        .modelName(modelName)
                        .build();
            } catch (Exception e) {
                // Fallback to mock
                chatModel = (messages) -> dev.langchain4j.model.output.Response.from(dev.langchain4j.data.message.AiMessage.from("AI Insight (Mock): Based on current B2B trends in Tunisia, this offer seems competitive."));
            }
        }
        return chatModel;
    }

    public String generateNegotiationInsight(String query) {
        try {
            return getChatModel().generate(query);
        } catch (Exception e) {
            return "AI Insight (Fallback): This negotiation aligns with standard export protocols for the agroalimentaire sector.";
        }
    }
}
