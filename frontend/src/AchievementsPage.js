import React from 'react';

const AchievementsPage = ({ user, leaderboard, onBack }) => {
    return (
        <div className="achievements-page">
            <button onClick={onBack} className="back-button">← Back to Home</button>
            <div className="achievements-layout">
                {/* Badges Section */}
                <div className="badge-list card">
                    <h3>Your Badges 🏆</h3>
                    {user.badges && user.badges.length > 0 ? (
                        user.badges.map((badge, index) => (
                            <div key={index} className="badge-card">
                                <img src="/images/badge-icon.png" alt="Badge" className="badge-icon" />
                                <div className="badge-text">
                                    <p><strong>{badge.lessonTitle}</strong></p>
                                    <small>({badge.courseTitle})</small>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>Complete a quiz to earn your first badge!</p>
                    )}
                </div>

                {/* Leaderboard Section */}
                <div className="leaderboard card">
                    <h3>Leaderboard 🚀</h3>
                    {leaderboard.map((player, index) => (
                        <div key={index} className="leaderboard-player">
                            <span>{index + 1}. {player.name}</span>
                            <span>{player.score} PTS</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AchievementsPage;