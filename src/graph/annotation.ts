import { Document } from '@langchain/core/documents';
import { Annotation } from '@langchain/langgraph';

export const InputStateAnnotation = Annotation.Root({
  question: Annotation<string>,
});

export const StateAnnotation = Annotation.Root({
  // input question
  question: Annotation<string>,
  // retrived context
  context: Annotation<Document[]>,
  // output
  answer: Annotation<string>,
});
