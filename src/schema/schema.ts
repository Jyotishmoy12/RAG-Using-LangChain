import { MemoryVectorStore } from 'langchain/vectorstores/memory';
import { embeddings } from '../configs/embeddingModel.js';
import { allSplits } from '../index.js';

export const vectorStoreQA = new MemoryVectorStore(embeddings);
await vectorStoreQA.addDocuments(allSplits);
