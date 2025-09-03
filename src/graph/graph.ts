import { StateGraph } from '@langchain/langgraph';
import { StateAnnotation } from './annotation.js';
import { generate, retrieve } from './retrievalAndGeneration.js';

export const graph = new StateGraph(StateAnnotation)
  .addNode('retrieve', retrieve)
  .addNode('generate', generate)
  .addEdge('__start__', 'retrieve')
  .addEdge('retrieve', 'generate')
  .addEdge('generate', '__end__')
  .compile();
