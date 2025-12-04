import express from 'express';
import dotenv from 'dotenv';
import runRoutes from './routes/run';
import webhookRoutes from './routes/webhook';

dotenv.config({ path: '../.env' }); // Load from root .env

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Health check
app.get('/health', (req, res) => {
    res.json({ ok: true });
});

// Routes
app.use('/api/run', runRoutes);
app.use('/webhook', webhookRoutes);

app.listen(port, () => {
    console.log(`Backend server running on port ${port}`);
});
