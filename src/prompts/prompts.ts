import { pull } from 'langchain/hub';
import { ChatPromptTemplate } from '@langchain/core/prompts';

export const promptTemplate = await pull<ChatPromptTemplate>('rlm/rag-prompt');
