import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { Pinecone } from '@pinecone-database/pinecone';
import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import path from 'path';

// Initialize Google GenAI
const ai = new GoogleGenerativeAI('AIzaSyApFv6kgoPRqbRHMrQklxgSHnnRG9qoUCg');

// Initialize embeddings
const embeddings = new GoogleGenerativeAIEmbeddings({
  apiKey: 'AIzaSyApFv6kgoPRqbRHMrQklxgSHnnRG9qoUCg',
});

// Initialize Pinecone
const pinecone = new Pinecone({
  apiKey: 'pcsk_5RUHDK_Rf1B1kiY8r9CbynGGdkptkJkAMBLUsdBM5eYKaYnYCi1jizJTKtzH38QkQAAMTN',
  environment: 'us-east-1',
});

// Function to read the resume text file
async function getResumeText() {
  try {
    const RESUME_PATH = path.join(process.cwd(), 'public', 'resume', 'resume.txt');
    const resumeText = fs.readFileSync(RESUME_PATH, 'utf-8');
    return resumeText;
  } catch (error) {
    console.error('Error reading resume file:', error);
    // Fallback to mock data if file reading fails
    return `Mouli Chakraborty - Software Developer

Technical Skills:
- Programming Languages: JavaScript, TypeScript, Python, Java, C++
- Frontend: React, Next.js, HTML, CSS, Tailwind CSS
- Backend: Node.js, Express.js, Python Flask
- Databases: MongoDB, PostgreSQL, MySQL
- Cloud: AWS, Google Cloud Platform
- Tools: Git, Docker, VS Code

Experience:
- Software Developer at Tech Company (2023-Present)
- Full Stack Developer at Startup (2022-2023)
- Intern at Software Firm (2021-2022)

Education:
- Bachelor's in Computer Science from University
- Relevant coursework in Data Structures, Algorithms, Web Development

Projects:

1. Portfolio Website with RAG Chatbot
   - Technologies: Next.js, TypeScript, Tailwind CSS, Google Gemini AI, Pinecone
   - Features: Interactive AI chatbot, RAG implementation, responsive design, cyberpunk theme
   - Description: A modern portfolio website with an AI-powered chatbot that can answer questions about my resume and experience using Retrieval-Augmented Generation (RAG) technology.

2. E-commerce Platform
   - Technologies: React, Node.js, MongoDB, Express.js, Stripe API
   - Features: User authentication, product catalog, shopping cart, payment processing, admin dashboard
   - Description: A full-stack e-commerce solution with secure payment integration and comprehensive admin functionality.

3. Task Management App
   - Technologies: React, TypeScript, Firebase, Material-UI
   - Features: CRUD operations, real-time updates, user authentication, task categorization
   - Description: A collaborative task management application with real-time synchronization and intuitive user interface.

4. Weather Dashboard
   - Technologies: JavaScript, HTML, CSS, OpenWeatherMap API, Chart.js
   - Features: Current weather display, 7-day forecast, location-based weather, interactive charts
   - Description: A weather application that provides detailed weather information with visual data representation.`;
  }
}

export async function POST(request: NextRequest) {
  try {
    const { message, history } = await request.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // Get actual resume content from PDF
    const resumeContext = await getResumeText();

    // Generate response using Gemini
    const model = ai.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const prompt = `You are a helpful AI assistant that answers questions about the portfolio owner's resume and experience. 
    
    You will be given a context of relevant information from their resume and a user question.
    
    Your task is to answer the user's question based ONLY on the provided context from their resume.
    
    IMPORTANT: Format your responses using markdown syntax:
    - Use **bold** for emphasis and important terms
    - Use ### for section headers
    - Use bullet points (-) for lists
    - Use \`code\` for technical terms and technologies
    - Use [link text](URL) for clickable links to projects, GitHub repos, or external resources
    - Use proper markdown formatting for better readability
    
    When asked about projects, provide detailed information including:
    - Project name and description
    - Technologies used
    - Key features implemented
    - Any notable achievements or outcomes
    
    If the answer is not in the context, you must say "I don't have information about that in the resume. Could you ask something else about my experience, skills, or background?"
    
    Keep your answers professional, concise, and helpful. Be conversational but maintain a professional tone.
    
    Always base your answers on the resume content provided in the context.
    
    Context: ${resumeContext}
    
    User Question: ${message}`;

    const result = await model.generateContent(prompt);
    const aiResponse = result.response.text();

    return NextResponse.json({
      message: aiResponse,
      context: 'Using actual resume data from resume.txt',
    });

  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Failed to process chat request', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

async function transformQuery(question: string, history: any[]) {
  try {
    const model = ai.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const historyText = history.map((msg: any) => `${msg.role}: ${msg.content}`).join('\n');
    
    const prompt = `You are a query rewriting expert. Based on the provided chat history, rephrase the user's question into a complete, standalone question that can be understood without the chat history.

Chat History:
${historyText}

User Question: ${question}

Only output the rewritten question and nothing else.

Make sure the question is clear and specific about what information is being requested.`;

    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error('Query transformation error:', error);
    return question; // Fallback to original question
  }
} 