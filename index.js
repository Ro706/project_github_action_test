
import express from 'express';

const app = express();

// Middleware
app.use(express.json());

// Home API
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        msg: 'Hello from the server'
    });
});

// Health Check API
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        status: 'Server is running'
    });
});

export default app;
