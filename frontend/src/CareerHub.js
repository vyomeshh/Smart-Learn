import React, { useState } from 'react';

const CareerHub = ({ user, onBack, onProfileUpdate }) => {
    const [linkedInUrl, setLinkedInUrl] = useState(user.linkedInUrl || '');
    const [githubUrl, setGithubUrl] = useState(user.githubUrl || '');
    const [resumeFile, setResumeFile] = useState(null);
    const [profileMessage, setProfileMessage] = useState('');
    const [question, setQuestion] = useState('');
    const [chatHistory, setChatHistory] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setResumeFile(e.target.files[0]);
        }
    };

    const handleProfileSave = async (e) => {
        e.preventDefault();
        setProfileMessage('Saving...');
        try {
            // For this showcase, we'll just use the filename as a placeholder.
            // A real app would upload the file to a cloud service and get a URL.
            const resumeUrl = resumeFile ? resumeFile.name : user.resumeUrl;

            const response = await fetch('http://localhost:5000/api/career-profile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: user.id, linkedInUrl, githubUrl, resumeUrl }),
            });
            const data = await response.json();
            setProfileMessage(data.message);
            onProfileUpdate(data.user); // This updates the state in Dashboard.js
        } catch (error) {
            setProfileMessage('Error saving profile.');
        }
    };

    const handleAskQuestion = async (e) => { /* ... existing code ... */ };

    return (
        <div className="course-view">
            <button onClick={onBack} className="back-button">← Back to Dashboard</button>
            <div className="career-hub-container">
                <div className="profile-section">
                    <h3>Your Career Profile</h3>
                    <p>Keep your links updated for the best AI advice.</p>
                    <form onSubmit={handleProfileSave} className="profile-form">
                        <div className="form-group">
                            <label htmlFor="linkedin">LinkedIn Profile URL</label>
                            <input id="linkedin" type="url" placeholder="https://linkedin.com/in/yourname" value={linkedInUrl} onChange={(e) => setLinkedInUrl(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label htmlFor="github">GitHub Profile URL</label>
                            <input id="github" type="url" placeholder="https://github.com/yourusername" value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label htmlFor="resume">Upload Resume</label>
                            <input id="resume" type="file" onChange={handleFileChange} />
                            {user.resumeUrl && !resumeFile && <small>Current: {user.resumeUrl}</small>}
                        </div>
                        <button type="submit">Save Profile</button>
                        {profileMessage && <p className="message">{profileMessage}</p>}
                    </form>
                </div>
                <div className="ai-counselor-section">
                    {/* ... AI Counselor chat code ... */}
                </div>
            </div>
        </div>
    );
};

export default CareerHub;