import { concat } from '@langchain/core/utils/stream';
import type { InputStateAnnotation, StateAnnotation } from './annotation.js';
import { vectorStore } from '../configs/vectorStore.js';
import { promptTemplate } from '../prompts/prompts.js';
import { llm } from '../configs/chatModel.js';

export const retrieve = async (state: typeof InputStateAnnotation.State) => {
  const retrieveDocs = await vectorStore.similaritySearch(state.question);
  return { context: retrieveDocs };
};

export const generate = async (state: typeof StateAnnotation.State) => {
  const docsContent = state.context.map((doc) => doc.pageContent).join('\n');
  const messages = await promptTemplate.invoke({
    question: state.question,
    context: docsContent,
  });
  const response = await llm.invoke(messages);
  return { answer: response.content };
};
