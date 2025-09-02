import { MemoryVectorStore } from 'langchain/vectorstores/memory';
import { embeddings } from './embeddingModel.js';

export const vectorStore = new MemoryVectorStore(embeddings);
