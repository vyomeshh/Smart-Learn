import React from 'react';

const DashboardHome = ({ user, setView }) => {
    return (
        <div className="dashboard-home">
            <div className="home-header">
                <h1>Welcome, {user.name}!</h1>
                <p>What would you like to do today?</p>
            </div>
            <div className="tile-grid">
                {/* Tile 1: Your Courses */}
                <div className="dashboard-tile" onClick={() => setView('courses')}>
                    {/* Ensure this path is correct: /images/tile-courses.svg */}
                    <img src="/images/tile-courses.svg" alt="Courses" className="tile-icon" />
                    <h2>Your Courses</h2>
                    <p>Continue your learning journey and start new lessons.</p>
                </div>

                {/* Tile 2: Achievements */}
                <div className="dashboard-tile" onClick={() => setView('achievements')}>
                    {/* Ensure this path is correct: /images/tile-achievements.svg */}
                    <img src="/images/tile-achievements.svg" alt="Achievements" className="tile-icon" />
                    <h2>Achievements</h2>
                    <p>View your earned badges and check the leaderboard.</p>
                </div>

                {/* Tile 3: Career Hub */}
                <div className="dashboard-tile" onClick={() => setView('careerHub')}>
                    {/* Ensure this path is correct: /images/tile-career.svg */}
                    <img src="/images/tile-career.svg" alt="Career Hub" className="tile-icon" />
                    <h2>Career Hub</h2>
                    <p>Get AI-powered career advice and manage your profile.</p>
                </div>
            </div>
        </div>
    );
};

export default DashboardHome;