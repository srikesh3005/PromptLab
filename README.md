# PromptLab 🚀

PromptLab is a SaaS platform for comparing LLM outputs. It allows users to run prompts against multiple AI models and compare the results side-by-side with beautiful visualizations.

## ✨ Features

- **Multi-Model Comparison**: Test prompts across multiple AI models simultaneously
- **Prompt Collections**: Organize and manage your prompts efficiently
- **History Tracking**: Keep track of all your prompt runs
- **Experiments**: Batch-test prompts with performance metrics
- **Beautiful Landing Page**: Modern, responsive landing page for marketing
- **User Authentication**: Secure Firebase authentication
- **Dark Theme**: Professional dark mode interface

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Firebase account
- OpenRouter API key (for AI models)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/srikesh3005/PromptLab.git
    cd PromptLab
    ```

2.  **Install dependencies:**
    ```bash
    # Install frontend dependencies
    cd frontend
    npm install
    
    # Install backend dependencies
    cd ../backend
    npm install
    ```

3.  **Configure Environment Variables:**
    
    **⚠️ IMPORTANT: Never commit `.env` files with real API keys!**
    
    See [ENV_SETUP.md](./ENV_SETUP.md) for detailed instructions.
    
    Quick setup:
    ```bash
    # Frontend
    cd frontend
    cp .env.example .env
    # Edit .env with your actual API keys
    
    # Backend
    cd ../backend
    cp .env.example .env
    # Edit .env with your actual API keys
    ```

4.  **Run Development Servers:**
    
    ```bash
    # Frontend (from frontend directory)
    npm run dev
    
    # Backend (from backend directory, in another terminal)
    npm run dev
    ```
    
    Frontend will run on: http://localhost:5173  
    Backend will run on: http://localhost:3000

## 📁 Project Structure

```
PromptLab/
├── frontend/              # React + Vite + TypeScript
│   ├── src/
│   │   ├── pages/        # Page components (Landing, Login, etc.)
│   │   ├── components/   # Reusable components
│   │   ├── lib/          # Firebase, OpenRouter configs
│   │   └── contexts/     # React contexts (Auth)
│   ├── .env.example      # Frontend environment template
│   └── package.json
│
├── backend/              # Express + TypeScript server
│   ├── src/
│   │   ├── routes/       # API routes
│   │   ├── adapters/     # AI model adapters
│   │   └── db/           # Firebase admin setup
│   ├── .env.example      # Backend environment template
│   └── package.json
│
├── .env.example          # Root environment template (legacy)
├── .gitignore            # Git ignore rules (includes .env)
└── ENV_SETUP.md          # Detailed environment setup guide
```

## 🔒 Security

**This project is configured to protect sensitive data:**

- ✅ All `.env` files are in `.gitignore`
- ✅ API keys use environment variables
- ✅ Separate `.env.example` files with placeholder values
- ✅ Firebase config uses environment variables
- ✅ OpenRouter API key uses environment variables

**Before pushing to GitHub:**
1. Verify no `.env` files are tracked: `git status`
2. Ensure all API keys are in environment variables
3. Check `.gitignore` includes all sensitive files
4. Review `ENV_SETUP.md` for secure setup instructions

## 🗄️ Database

This project uses **Firebase (Firestore)** for data storage:
- User authentication
- Prompt collections
- Run history
- User settings

Configure your Firebase project using environment variables (see `ENV_SETUP.md`).

## 💳 Payments

**Razorpay** is integrated for payments. Webhook handling is in `backend/src/routes/webhook.ts`.

Configure Razorpay keys in your backend `.env` file.

## 🤖 AI Models

Uses **OpenRouter** API to access multiple free AI models:
- Amazon Nova 2 Lite
- Arcee Trinity Mini
- TNG Chimera
- AllenAI OLMo 3 32B
- And many more!

## 📝 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Ensure no API keys are committed
5. Submit a pull request

## 📧 Support

For questions or issues, please open a GitHub issue.
