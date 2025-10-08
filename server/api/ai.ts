import { createOpenAIModel, generateChatResponse } from "../services/ai-service";

const runtimeConfig = useRuntimeConfig();

export default defineEventHandler(async (event) => {
    const body = await readBody(event);
    const { messages } = body;

    const id = messages.length.toString();

    const openaiApiKey = runtimeConfig.openaiApiKey;
    const openaiModel = createOpenAIModel(openaiApiKey);

    const response = await generateChatResponse(openaiModel, messages);

    

    return {
        id,
        role: "assistant",
        content: response,
    };
});