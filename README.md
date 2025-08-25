# Calorie Info App (Author - Elijah L. McNamara)

**AI-powered calorie estimation app** - Input meals and get instant calorie breakdowns!

🚀 **Works immediately** - No API key required for demo  
🤖 **Real AI available** - Add your own API key for live estimates  
📱 **Full-featured** - User auth, responsive design, production-ready  

---

## ⚡ Quick Start (2 minutes)

### 1. Install & Run
```bash
# Install dependencies
cd backend && npm install
cd ../frontend && npm install

# Start backend (Terminal 1)
cd backend
npm run dev

# Start frontend (Terminal 2) 
cd frontend  
npm run dev
```

### 2. Open App
- **Frontend:** http://localhost:5173
- **Login:** test@example.com / 123456

**That's it!** The app works immediately with realistic mock data.

---

## 🤖 Enable Real AI (Optional)

Want real AI-powered calorie estimates instead of mock data?

### Option 1: Groq (Free & Fast)
1. Get free API key: https://console.groq.com/
2. ```bash
   cd backend
   cp .env.example .env
   ```
3. Add to `.env`:
   ```
   GROQ_API_KEY=gsk-your-groq-key-here
   ```
4. Restart backend: `npm run dev`

### Option 2: OpenAI 
1. Get API key: https://platform.openai.com/
2. Update `backend/src/ai.ts`:
   ```javascript
   const MOCK_MODE = !process.env.OPENAI_API_KEY;
   // ... update OpenAI config
   ```
3. Add to `.env`:
   ```
   OPENAI_API_KEY=sk-your-openai-key
   ```

---

## 🎯 Features

- **Instant Demo** - Works without any setup
- **Smart AI** - Real calorie estimation with ingredient breakdown  
- **User Authentication** - Secure login/signup system
- **Responsive Design** - Works on desktop & mobile
- **Production Ready** - Built with TypeScript, React, Express

## 🛠 Tech Stack

**Frontend:** React, TypeScript, Tailwind CSS  
**Backend:** Node.js, Express, TypeScript  
**AI:** Groq/OpenAI API with mock fallback  
**Database:** SQLite (Prisma ORM)  

## 📋 API Usage

**POST** `/api/calories`
```json
{
  "input": "2 eggs on toast with butter"  
}
```

**Response:**
```json
{
  "meal": "2 eggs on toast with butter",
  "totalCalories": 420,
  "breakdown": [
    {"ingredient": "Eggs", "calories": 140},
    {"ingredient": "Toast", "calories": 160}, 
    {"ingredient": "Butter", "calories": 120}
  ]
}
```

---

## 🚀 Production Deployment

Ready for deployment to Vercel, Netlify, Railway, or any cloud provider. Environment variables are properly configured and the app includes error handling, loading states, and fallback modes.

**Default login for testing:**  
📧 test@example.com  
🔒 123456