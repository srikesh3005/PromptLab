# PromptLab - Environment Setup Guide

## 🔐 Setting Up Environment Variables

This project uses environment variables to keep sensitive API keys and configuration secure. Follow these steps to set up your environment:

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

3. Open `.env` and fill in your actual values:
   ```env
   # Firebase Configuration (Get from Firebase Console)
   VITE_FIREBASE_API_KEY=your_actual_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id

   # OpenRouter API (Get from https://openrouter.ai)
   VITE_OPENROUTER_API_KEY=your_actual_openrouter_api_key
   VITE_OPENROUTER_BASE_URL=https://openrouter.ai/api/v1

   # Backend API URL
   VITE_BACKEND_URL=http://localhost:3000
   ```

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

3. Open `.env` and fill in your actual values:
   ```env
   PORT=3000

   # Firebase Admin SDK
   FIREBASE_PROJECT_ID=your_project_id
   FIREBASE_CLIENT_EMAIL=your_service_account_email
   FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

   # Payment Gateway (Optional)
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret
   RAZORPAY_WEBHOOK_SECRET=your_webhook_secret

   # AI API Keys (Optional - for backend adapters)
   OPENAI_API_KEY=your_openai_api_key
   CLAUDE_API_KEY=your_claude_api_key
   GEMINI_API_KEY=your_gemini_api_key

   # Authentication
   JWT_SECRET=your_random_jwt_secret_string

   # CORS Configuration
   FRONTEND_BASE_URL=http://localhost:5173
   ```

## 🔑 Where to Get API Keys

### Firebase
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Click on Project Settings ⚙️
4. Under "Your apps" section, you'll find your Firebase configuration
5. For backend: Generate a new private key under Service Accounts

### OpenRouter
1. Go to [OpenRouter](https://openrouter.ai/)
2. Sign up/Login
3. Navigate to Keys section
4. Create a new API key

### Razorpay (Optional)
1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Navigate to Settings → API Keys
3. Generate Test/Live keys

## ⚠️ Security Best Practices

1. **Never commit `.env` files** - They are already in `.gitignore`
2. **Keep `.env.example` updated** - But with placeholder values only
3. **Use different keys for development and production**
4. **Rotate API keys regularly**
5. **Limit API key permissions** - Only grant necessary permissions
6. **Use environment-specific files**:
   - `.env.development` for local development
   - `.env.production` for production builds

## 🚀 Running the Project

After setting up environment variables:

```bash
# Frontend
cd frontend
npm install
npm run dev

# Backend
cd backend
npm install
npm run dev
```

## 📝 Environment Variable Prefixes

- **Vite (Frontend)**: All variables must start with `VITE_`
- **Node.js (Backend)**: No prefix required

## 🔍 Troubleshooting

### "Environment variable is undefined"
- Make sure you've created the `.env` file (not just `.env.example`)
- Restart your development server after changing `.env` files
- Check that variable names match exactly (case-sensitive)

### Firebase errors
- Verify all Firebase config values are correct
- Make sure your Firebase project has Authentication enabled
- Check Firestore rules are properly configured

### OpenRouter API errors
- Verify your API key is active
- Check you have sufficient credits/quota
- Ensure the model IDs are correct
