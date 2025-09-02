import 'cheerio';
import { CheerioWebBaseLoader } from '@langchain/community/document_loaders/web/cheerio';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import { vectorStore } from './configs/vectorStore.js';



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
  chunkSize:1000,
  chunkOverlap: 200,
});

const allSplits = await splitter.splitDocuments(docs);

const store = await vectorStore.addDocuments(allSplits);
