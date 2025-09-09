const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['Student', 'Teacher', 'Parent'], required: true },
    

    linkedInUrl: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    resumeUrl: { type: String, default: '' }, // In a real app, this might point to a file storage URL

 
    completedLessons: { type: [String], default: [] },
    badges: {
        type: [{
            lessonId: String,
            lessonTitle: String,
            courseTitle: String,
            earnedAt: { type: Date, default: Date.now }
        }],
        default: []
    }
});

module.exports = mongoose.model('User', UserSchema);