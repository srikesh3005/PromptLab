# PromptLab

PromptLab is a SaaS platform for comparing LLM outputs. It allows users to run prompts against multiple models (OpenAI, Claude, Gemini) and compare the results side-by-side.

## Getting Started

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Configure Environment:**
    Copy `.env.example` to `.env` and add your API keys.
    ```bash
    cp .env.example .env
    ```
    *Note: You will need API keys for OpenAI, Anthropic (Claude), and Google (Gemini). You also need a Supabase connection string and Razorpay test keys.*

3.  **Run Development Server:**
    Start both the frontend and backend concurrently:
    ```bash
    npm run dev
    ```

## Project Structure

-   `frontend/`: React + Vite + TypeScript application.
-   `backend/`: Express + TypeScript server.
-   `adapters/`: Documentation for model adapters.
-   `infra/`: Infrastructure documentation.
-   `tests/`: Sample inputs and test scripts.

## Database

This project uses Postgres (via Supabase). Run the migration script in `backend/src/db/migrate.sql` to set up your schema.

## Payments

Razorpay is used for payments. Webhook handling is stubbed in `backend/src/routes/webhook.ts`.
