# RAG Chatbot Setup Guide

This guide will help you set up the RAG-based chatbot for your portfolio website.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Create a `.env.local` file in your project root with the following variables:

```env
# Gemini API Key (from Google AI Studio)
GEMINI_API_KEY=your_gemini_api_key_here

# Pinecone Configuration
PINECONE_API_KEY=your_pinecone_api_key_here
PINECONE_ENVIRONMENT=us-east-1
PINECONE_INDEX_NAME=your_index_name_here
```

### 3. Get API Keys

#### Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy the key to your `.env.local` file

#### Pinecone Setup
1. Go to [Pinecone Console](https://app.pinecone.io/)
2. Create a new project
3. Create a new index:
   - Name: Choose a unique name (e.g., `portfolio-resume`)
   - Dimensions: `768` (for text-embedding-004 model)
   - Metric: `cosine`
   - Cloud: Choose your preferred region
4. Copy the API key and index name to your `.env.local` file

### 4. Prepare Your Resume

1. Your resume is available in the `public/resume/` folder:
   - `Mouli_Chakraborty CV.pdf` - Original PDF resume
   - `resume.txt` - Text version used by the chatbot
2. The chatbot reads from `resume.txt` for better performance and reliability
3. If you update your resume, also update the `resume.txt` file to keep the chatbot current

### 5. Index Your Resume

Run the indexing script to upload your resume to Pinecone:

```bash
npm run index-resume
```

This will:
- Load your resume PDF
- Split it into chunks
- Convert chunks to embeddings
- Upload to Pinecone

### 6. Start the Development Server

```bash
npm run dev
```

The chatbot will appear as a floating button in the bottom-right corner of your portfolio!

## 🎯 How It Works

### RAG Pipeline

1. **User asks a question** → Chatbot sends to API
2. **Query embedding** → Convert question to vector
3. **Vector search** → Find relevant resume chunks in Pinecone
4. **Context retrieval** → Get top 5 most relevant chunks
5. **AI generation** → Gemini generates answer using retrieved context
6. **Response** → Send answer back to user

### Features

- ✅ **Resume-based answers** - Only answers from your actual resume
- ✅ **No hallucinations** - Grounded in your real experience
- ✅ **Conversational** - Maintains chat history for follow-up questions
- ✅ **Professional tone** - Matches your portfolio's style
- ✅ **Responsive design** - Works on all devices
- ✅ **Cyberpunk theme** - Matches your portfolio's aesthetic

## 🔧 Customization

### Chatbot Appearance

Edit `components/chatbot.tsx` to customize:
- Colors and styling
- Welcome message
- Chat window size
- Position on screen

### AI Behavior

Edit `app/api/chat/route.ts` to customize:
- System prompt
- Number of context chunks retrieved
- Response tone and style

### Resume Indexing

Edit `scripts/index-resume.js` to customize:
- Chunk size and overlap
- PDF loading options
- Embedding model settings

## 🐛 Troubleshooting

### Common Issues

1. **"Missing environment variables"**
   - Check your `.env.local` file
   - Ensure all required variables are set

2. **"PDF not found"**
   - Make sure `Mouli_Chakraborty CV.pdf` is in the `public/resume/` folder
   - Check file permissions

3. **"Pinecone connection failed"**
   - Verify your API key and index name
   - Check if your Pinecone index exists and is active

4. **"Gemini API error"**
   - Verify your Gemini API key
   - Check API quota and limits

### Debug Mode

Add `console.log` statements in the API route to debug:

```javascript
// In app/api/chat/route.ts
console.log('Query:', transformedQuery);
console.log('Context found:', context);
console.log('AI Response:', aiResponse);
```

## 📚 Example Questions

Try asking the chatbot:

- "What are your technical skills?"
- "Tell me about your work experience"
- "What projects have you worked on?"
- "What's your educational background?"
- "What technologies do you know?"
- "Describe your role at [company]"

## 🔄 Updating Your Resume

When you update your resume:

1. Replace `public/resume/Mouli_Chakraborty CV.pdf` with your new version
2. Run `npm run index-resume` to re-index
3. The chatbot will now use your updated information

## 🎨 Design Integration

The chatbot is designed to match your portfolio's cyberpunk/blockchain theme:

- Uses your existing color scheme
- Matches typography and spacing
- Includes hover effects and animations
- Responsive and accessible

## 📱 Mobile Support

The chatbot is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- Touch devices

## 🔒 Privacy & Security

- Your resume data is stored securely in Pinecone
- API keys are kept in environment variables
- No sensitive data is logged or stored locally
- Chat history is not persisted between sessions

## 🚀 Deployment

When deploying to production:

1. Set up environment variables on your hosting platform
2. Ensure your Pinecone index is in the same region as your app
3. Test the chatbot functionality
4. Monitor API usage and costs

---

**Need help?** Check the console for error messages or review the API logs for debugging information. 