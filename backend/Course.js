// backend/Course.js

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const QuizSchema = new Schema({
    question: { type: String, required: true },
    options: [{ type: String, required: true }],
    correctAnswer: { type: String, required: true },
});

const LessonSchema = new Schema({
    title: { type: String, required: true },
    content: { type: String, required: true }, // Can be text, markdown, or a video URL
    quizzes: [QuizSchema]
});

const CourseSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    lessons: [LessonSchema]
});

module.exports = mongoose.model('Course', CourseSchema);