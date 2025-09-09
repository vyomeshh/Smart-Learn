import React, { useState } from 'react';

// --- Wellbeing Modal Component ---
// This component appears when the AI detects a student might be struggling.
const WellbeingModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3>It's Okay to Take a Break!</h3>
                <p>Learning can be challenging. Remember to take a short break if you're feeling stuck. Reviewing the lesson material again can also help.</p>
                <button onClick={onClose}>Got it</button>
            </div>
        </div>
    );
};

// --- Quiz Component ---
// This component handles the logic for a single quiz, including tracking failed attempts.
const Quiz = ({ quiz, userId, courseTitle, lessonId, lessonTitle, onQuizComplete }) => {
    const [selectedAnswer, setSelectedAnswer] = useState('');
    const [message, setMessage] = useState('');
    const [failedAttempts, setFailedAttempts] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedAnswer) {
            setMessage("Please select an answer.");
            return;
        }
        try {
            const response = await fetch('http://localhost:5000/api/quizzes/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, courseTitle, lessonId, lessonTitle, question: quiz.question, selectedAnswer }),
            });
            const data = await response.json();
            setMessage(data.message);
            
            if (data.correct) {
                setFailedAttempts(0); // Reset failed attempts on a correct answer.
                onQuizComplete(data.user);
            } else {
                const newAttemptCount = failedAttempts + 1;
                setFailedAttempts(newAttemptCount);
                // AI Wellbeing Logic: If the user fails 3 times, show the supportive modal.
                if (newAttemptCount >= 3) {
                    setIsModalOpen(true);
                }
            }
        } catch (error) {
            setMessage("Error submitting quiz.");
        }
    };

    return (
        <div className="quiz">
            <WellbeingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            <h4>Quiz: {quiz.question}</h4>
            <form onSubmit={handleSubmit}>
                {quiz.options.map((option, index) => (
                    <div key={index} className="quiz-option">
                        <input type="radio" id={`${lessonId}-${option}`} name={`quiz-${lessonId}`} value={option} onChange={(e) => setSelectedAnswer(e.target.value)} />
                        <label htmlFor={`${lessonId}-${option}`}>{option}</label>
                    </div>
                ))}
                <button type="submit">Submit Answer</button>
            </form>
            {message && <p className="message">{message}</p>}
        </div>
    );
};

// --- Main CourseView Component ---
// This component displays the entire learning path for a selected course.
const CourseView = ({ course, user, onBack, onQuizComplete }) => {
    return (
        <div className="course-view">
            <button onClick={onBack} className="back-button">← Back to Courses</button>
            <h3>{course.title}</h3>
            {course.lessons.map((lesson, index) => {
                // Safety check: ensure completedLessons exists before using it.
                const completedLessons = user.completedLessons || [];
                const isCompleted = completedLessons.includes(lesson._id);
                // A lesson is unlocked if it's the first one, or if the previous one has been completed.
                const isUnlocked = index === 0 || completedLessons.includes(course.lessons[index - 1]._id);

                return (
                    <div key={lesson._id} className={`lesson-card ${!isUnlocked ? 'locked' : ''} ${isCompleted ? 'completed' : ''}`}>
                        <h4>
                            {isCompleted ? '✅' : isUnlocked ? '📖' : '🔒'} {lesson.title}
                        </h4>
                        {/* Only display the content and quiz if the lesson is unlocked */}
                        {isUnlocked && (
                            <>
                                <p className="lesson-content">{lesson.content}</p>
                                {lesson.quizzes.map((quiz, q_index) => (
                                    <Quiz
                                        key={q_index}
                                        quiz={quiz}
                                        userId={user.id}
                                        courseTitle={course.title}
                                        lessonId={lesson._id}
                                        lessonTitle={lesson.title}
                                        onQuizComplete={onQuizComplete}
                                    />
                                ))}
                            </>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default CourseView;