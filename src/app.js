
const express = require('express');

const app = express();

app.disable('x-powered-by');
// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to our DevSecOps API'
    });
});

// Health endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        message: 'DevSecOps API is running'
    });
});

// Tasks endpoint
app.get('/api/tasks', (req, res) => {
    const tasks = [
        {
            id: 1,
            title: 'Learn Node.js',
            completed: true
        },
        {
            id: 2,
            title: 'Learn Docker',
            completed: false
        },
        {
            id: 3,
            title: 'Build DevSecOps Pipeline',
            completed: false
        }
    ];

    res.status(200).json({
        success: true,
        totalTasks: tasks.length,
        data: tasks
    });
});

module.exports = app;
