import { pull } from "langchain/hub"
import { ChatPromptTemplate } from "@langchain/core/prompts"


export const promptTemplate = async () => {
	return await pull<ChatPromptTemplate>("rlm/rag-prompt");
};
