// --- Basic Setup ---
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // This line loads the .env file

// --- Import Models ---
const User = require('./User');
const Course = require('./Course');

const app = express();
const PORT = 5000;

// --- Middleware ---
app.use(express.json());
app.use(cors());

// --- MongoDB Connection ---
mongoose.connect("mongodb://localhost:27017/smart-edu")
    .then(() => console.log("MongoDB connected successfully!"))
    .catch(err => console.log("MongoDB connection error:", err));

// --- Existing API Routes ---
app.post('/api/register', async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        if (!name || !email || !password || !role) {
            return res.status(400).json({ message: 'Please enter all fields.' });
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User with this email already exists.' });
        }
        const newUser = new User({ name, email, password, role });
        const savedUser = await newUser.save();
        res.status(201).json(savedUser);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// --- THIS LOGIN ROUTE IS NOW FIXED ---
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Please enter all fields.' });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'User does not exist.' });
        }
        if (user.password !== password) {
            return res.status(400).json({ message: 'Invalid credentials.' });
        }
        // The user object now includes ALL fields needed by the frontend
        res.status(200).json({
            message: 'Login successful!',
            user: { 
                id: user._id, 
                name: user.name, 
                email: user.email, 
                role: user.role, 
                completedLessons: user.completedLessons, 
                badges: user.badges,
                linkedInUrl: user.linkedInUrl, // Added
                githubUrl: user.githubUrl     // Added
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

app.get('/api/courses', async (req, res) => {
    try {
        const courses = await Course.find();
        res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});
app.post('/api/quizzes/submit', async (req, res) => {
    try {
        const { userId, courseTitle, lessonId, lessonTitle, question, selectedAnswer } = req.body;
        const course = await Course.findOne({ "lessons._id": lessonId });
        if (!course) return res.status(404).json({ message: "Course or Lesson not found" });
        const lesson = course.lessons.id(lessonId);
        const quiz = lesson.quizzes.find(q => q.question === question);
        if (!quiz) return res.status(404).json({ message: "Quiz not found" });
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: "User not found" });
        if (quiz.correctAnswer === selectedAnswer) {
            if (!user.completedLessons.includes(lessonId)) {
                user.completedLessons.push(lessonId);
                if (!user.badges.some(b => b.lessonId === lessonId)) {
                    user.badges.push({ lessonId, lessonTitle, courseTitle });
                }
                await user.save();
            }
            res.status(200).json({ correct: true, message: "Correct! You've unlocked the next lesson.", user: user });
        } else {
            res.status(200).json({ correct: false, message: "Not quite. Review the lesson and try again!" });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});
app.get('/api/leaderboard', async (req, res) => {
    try {
        const users = await User.find().select('name badges').limit(10);
        const leaderboard = users
            .map(user => ({ name: user.name, score: user.badges.length }))
            .sort((a, b) => b.score - a.score);
        res.status(200).json(leaderboard);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});


// --- NEW CAREER HUB ROUTES ---
// THIS ROUTE IS NOW FIXED TO HANDLE THE RESUME
app.post('/api/career-profile', async (req, res) => {
    try {
        const { userId, linkedInUrl, githubUrl, resumeUrl } = req.body;
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        user.linkedInUrl = linkedInUrl;
        user.githubUrl = githubUrl;
        user.resumeUrl = resumeUrl; // Added resume handling
        await user.save();
        
        // Return the full, updated user object to sync the frontend
        res.status(200).json({ message: "Profile updated successfully!", user });
    } catch (error) {
        console.error("Career profile update error:", error);
        res.status(500).json({ message: "Server Error" });
    }
});
app.post('/api/career-advice', async (req, res) => {
    try {
        const { userId, question } = req.body;
        const user = await User.findById(userId).select('name linkedInUrl githubUrl badges');

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const prompt = `
            You are an expert career counselor for a student using an educational platform.
            The student's name is ${user.name}.
            Their LinkedIn profile is: ${user.linkedInUrl || "Not provided"}.
            Their GitHub profile is: ${user.githubUrl || "Not provided"}.
            They have earned badges in these topics: ${user.badges.map(b => b.lessonTitle).join(', ') || "None yet"}.

            The student has the following question: "${question}"

            Based on their profile and the skills they are learning, provide a concise, helpful, and encouraging answer. Address the student by their name.
        `;

        const geminiResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.AIzaSyAOUmim1hyUOOsIQ18mxx6cMq9wZNVZPKU}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });

        if (!geminiResponse.ok) {
            const errorBody = await geminiResponse.text();
            console.error("Gemini API Error:", errorBody);
            throw new Error(`Gemini API request failed with status ${geminiResponse.status}`);
        }

        const geminiData = await geminiResponse.json();
        const aiResponse = geminiData.candidates[0].content.parts[0].text;
        
        res.status(200).json({ answer: aiResponse });

    } catch (error) {
        console.error("AI advice error:", error);
        res.status(500).json({ message: "Error getting advice from AI." });
    }
});


// --- Start the Server ---
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
