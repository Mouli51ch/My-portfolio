import * as dotenv from 'dotenv';
dotenv.config();

import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { Pinecone } from '@pinecone-database/pinecone';
import { Document } from '@langchain/core/documents';
import fs from 'fs';
import path from 'path';

async function indexResume() {
  try {
    console.log('🚀 Starting resume indexing process...');
    
    // Step 1: Load the resume text file
    const RESUME_PATH = './public/resume/resume.txt';
    console.log(`📄 Loading resume from: ${RESUME_PATH}`);
    
    // Read the resume text file
    const resumeText = fs.readFileSync(RESUME_PATH, 'utf-8');
    
    console.log('✅ Resume file read successfully');
    console.log(`📄 Resume text length: ${resumeText.length} characters`);
    
    const rawDocs = [new Document({ pageContent: resumeText, metadata: { source: 'resume' } })];
    console.log(`✅ Resume content loaded successfully`);
    
    // Step 2: Create chunks of the content
    console.log('✂️ Creating text chunks...');
    const textSplitter = new RecursiveCharacterTextSplitter({
      chunkSize: 512, // Match Pinecone index dimensions
      chunkOverlap: 100,
    });
    
    const chunkedDocs = await textSplitter.splitDocuments(rawDocs);
    console.log(`✅ Chunking completed. Created ${chunkedDocs.length} chunks`);
    
    // Step 3: Initialize the embedding model
    console.log('🧠 Initializing embedding model...');
    const embeddings = new GoogleGenerativeAIEmbeddings({
      apiKey: GEMINI_API_KEY,
    });
    console.log('✅ Embedding model configured');
    
    // Step 4: Initialize Pinecone
    console.log('🌲 Connecting to Pinecone...');
    const pinecone = new Pinecone({
      apiKey: PINECONE_API_KEY,
      environment: 'us-east-1',
    });
    const pineconeIndex = pinecone.Index(PINECONE_INDEX_NAME);
    console.log('✅ Pinecone connected successfully');
    
    // Step 5: Upload chunks to Pinecone
    console.log('📤 Uploading chunks to Pinecone...');
    
    // Convert documents to vectors and upload
    const vectors = [];
    for (let i = 0; i < chunkedDocs.length; i++) {
      const doc = chunkedDocs[i];
      const vector = await embeddings.embedQuery(doc.pageContent);
      vectors.push({
        id: `chunk_${i}`,
        values: vector,
        metadata: {
          text: doc.pageContent,
          source: doc.metadata.source
        }
      });
    }
    
    await pineconeIndex.upsert(vectors);
    
    console.log('🎉 Resume indexing completed successfully!');
    console.log(`📊 Summary:`);
    console.log(`   - Documents processed: ${rawDocs.length}`);
    console.log(`   - Chunks created: ${chunkedDocs.length}`);
    console.log(`   - Vectors uploaded: ${vectors.length}`);
    console.log(`   - Index name: ${PINECONE_INDEX_NAME}`);
    
  } catch (error) {
    console.error('❌ Error during indexing:', error);
    process.exit(1);
  }
}

// Use hardcoded values for now
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyApFv6kgoPRqbRHMrQklxgSHnnRG9qoUCg';
const PINECONE_API_KEY = process.env.PINECONE_API_KEY || 'pcsk_5RUHDK_Rf1B1kiY8r9CbynGGdkptkJkAMBLUsdBM5eYKaYnYCi1jizJTKtzH38QkQAAMTN';
const PINECONE_INDEX_NAME = process.env.PINECONE_INDEX_NAME || 'portfolio';

console.log('Using API keys:', {
  geminiKey: GEMINI_API_KEY ? 'Set' : 'Missing',
  pineconeKey: PINECONE_API_KEY ? 'Set' : 'Missing',
  pineconeIndex: PINECONE_INDEX_NAME ? 'Set' : 'Missing'
});

indexResume(); 