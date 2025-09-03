import 'cheerio';
import { CheerioWebBaseLoader } from '@langchain/community/document_loaders/web/cheerio';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import { vectorStore } from './configs/vectorStore.js';
import { graph } from './graph/graph.js';

// Load the blog post
const pTagSelector = 'p';
// p is for paragraph
const cheerioLoader = new CheerioWebBaseLoader(
  // we are using cheerio to load the blog post
  // because we need to extract the text from the blog post
  'https://lilianweng.github.io/posts/2023-06-23-agent/',
  {
    selector: pTagSelector,
  }
);

const docs = await cheerioLoader.load();

// we need to split the text into chunks because the model can only handle a certain number of tokens
// Split into chunks of 1000 tokens with 200 token overlap
const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 1000,
  chunkOverlap: 200,
});

export const allSplits = await splitter.splitDocuments(docs);

await vectorStore.addDocuments(allSplits);

// let inputs = {question: "What is task decompostion?"}
// const result = await graph.invoke(inputs);
// console.log(result.context.slice(0,2));
// console.log(`\nAnswer:${result["answer"]}`)
// console.log(inputs);
// console.log("\n====\n");
// for await (const chunk of await graph.stream(inputs, {
//   streamMode: "updates",
// })) {
//   console.log(chunk);
//   console.log("\n====\n");
// }

// const stream = await graph.stream(inputs, { streamMode: "messages" });

// for await (const [message, _metadata] of stream) {
//   process.stdout.write(message.content + "|");
// }

const totalDocuments = allSplits.length;
const third = Math.floor(totalDocuments / 3);

allSplits.forEach((document, i) => {
  if (i < third) {
    document.metadata['section'] = 'beginning';
  } else if (i < 2 * third) {
    document.metadata['section'] = 'middle';
  } else {
    document.metadata['section'] = 'end';
  }
});

console.log(allSplits[0]?.metadata);
