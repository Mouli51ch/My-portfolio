# 🚀 RAG Chatbot Setup Instructions

Your RAG-based chatbot is now integrated into your portfolio! Here's how to complete the setup:

## 📋 What's Already Done

✅ **Chatbot UI Component** - Floating chat interface matching your cyberpunk theme  
✅ **Backend API** - RAG system with Gemini and Pinecone integration  
✅ **Resume Integration** - Configured to use your `Mouli_Chakraborty CV.pdf`  
✅ **Dependencies** - All required packages installed  
✅ **Development Server** - Running at `http://localhost:3000`  

## 🔑 Step 1: Get Your API Keys

### Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated key

### Pinecone Setup
1. Go to [Pinecone Console](https://app.pinecone.io/)
2. Create a new account or sign in
3. Create a new project
4. Create a new index with these settings:
   - **Name**: `mouli-portfolio-resume` (or any unique name)
   - **Dimensions**: `768` (for text-embedding-004 model)
   - **Metric**: `cosine`
   - **Cloud**: Choose your preferred region (e.g., `us-east-1`)

## 🔧 Step 2: Create Environment File

1. Create a new file called `.env.local` in your project root
2. Add the following content (replace with your actual keys):

```env
# Gemini API Key
GEMINI_API_KEY=your_actual_gemini_api_key_here

# Pinecone Configuration
PINECONE_API_KEY=your_actual_pinecone_api_key_here
PINECONE_ENVIRONMENT=us-east-1
PINECONE_INDEX_NAME=mouli-portfolio-resume
```

## 📚 Step 3: Index Your Resume

Run this command to upload your resume to Pinecone:

```bash
npm run index-resume
```

This will:
- Load your resume content
- Split it into searchable chunks
- Convert to embeddings
- Upload to Pinecone

## 🎯 Step 4: Test the Chatbot

1. Your development server should be running at `http://localhost:3000`
2. Look for the floating chat button in the bottom-right corner
3. Click it to open the chatbot
4. Try asking questions like:
   - "What are your technical skills?"
   - "Tell me about your experience"
   - "What projects have you worked on?"

## 🎨 Features

### Chatbot Design
- **Cyberpunk Theme** - Matches your portfolio's aesthetic
- **Floating Interface** - Doesn't interfere with your content
- **Minimizable** - Users can minimize when not needed
- **Responsive** - Works on all devices
- **Professional** - Maintains your portfolio's tone

### RAG Capabilities
- **Resume-Based Answers** - Only responds with your actual information
- **No Hallucinations** - Grounded in your real experience
- **Conversational** - Maintains context for follow-up questions
- **Smart Search** - Finds relevant information quickly

## 🔄 Updating Your Resume

When you update your resume:

1. Replace `public/resume/Mouli_Chakraborty CV.pdf` with your new version
2. Run `npm run index-resume` to re-index
3. The chatbot will automatically use your updated information

## 🐛 Troubleshooting

### Common Issues

**"Missing environment variables"**
- Check your `.env.local` file exists
- Verify all variables are set correctly

**"Pinecone connection failed"**
- Verify your API key and index name
- Check if your Pinecone index is active

**"Gemini API error"**
- Verify your Gemini API key
- Check API quota limits

**Chatbot not appearing**
- Make sure the development server is running
- Check browser console for errors

## 📱 Mobile Testing

The chatbot is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- Touch devices

## 🚀 Deployment

When deploying to production:

1. Set up environment variables on your hosting platform
2. Ensure your Pinecone index is in the same region as your app
3. Test the chatbot functionality
4. Monitor API usage and costs

## 💡 Example Questions

Try these questions to test the chatbot:

- "What programming languages do you know?"
- "Tell me about your work experience"
- "What's your educational background?"
- "What projects have you completed?"
- "What technologies are you familiar with?"
- "Describe your role at your previous company"

## 🎉 You're All Set!

Your portfolio now has a sophisticated AI chatbot that can answer questions about your resume and experience. The chatbot will help visitors learn more about you in an interactive way!

---

**Need help?** Check the console for error messages or review the API logs for debugging information. 