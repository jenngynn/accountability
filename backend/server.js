// 1. Load environment variables from .env file
require('dotenv').config(); 

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Task = require('./models/Task');
const Apology = require('./models/Apology');


// 2. Initialize the Express application
const app = express();
const PORT = process.env.PORT || 5000;

// 3. Apply Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Allow the app to parse JSON body requests

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected');
        // start server
        app.listen(PORT, () => {
            console.log(`Server is running on port: ${PORT}`);
            console.log('Backend test route: http://localhost:5000/api/test');
        });
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
}

// 4. Define a simple test route (API endpoint)
app.get('/api/test', (req, res) => {
    // This is the data the React frontend will request and receive
    res.json({ message: "Hello from Express Backend!" });
});

app.get('/api/tasks', async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching tasks' });
    }
});

// Add this POST endpoint
app.post('/api/tasks', async (req, res) => {
    try {
        const { text } = req.body;
        if (!text || !text.trim()) {
            return res.status(400).json({ message: 'Task text is required' });
        }
        const newTask = new Task({ text: text.trim() });
        const savedTask = await newTask.save();
        res.status(201).json(savedTask);
    } catch (error) {
        res.status(500).json({ message: 'Error creating task', error: error.message });
    }
});

app.post('/api/apologies', async (req, res) => {
    try {
        const { whatDidYouDoWrong, howDidItAffectOthers, additionalThoughts } = req.body;
        
        if (!whatDidYouDoWrong || !howDidItAffectOthers) {
            return res.status(400).json({ message: 'All required fields must be provided' });
        }
        
        const newApology = new Apology({
            whatDidYouDoWrong: whatDidYouDoWrong.trim(),
            howDidItAffectOthers: howDidItAffectOthers.trim(),
            additionalThoughts: additionalThoughts ? additionalThoughts.trim() : ''
        });
        
        const savedApology = await newApology.save();
        res.status(201).json(savedApology);
    } catch (error) {
        res.status(500).json({ message: 'Error saving apology', error: error.message });
    }
});

connectDB();
