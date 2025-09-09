import React, { useState, useEffect } from 'react';
import DashboardHome from './DashboardHome';
import CourseView from './CourseView';
import CareerHub from './CareerHub';
import AchievementsPage from './AchievementsPage';

// --- Certificate Component ---
const Certificate = ({ user, course, onBack }) => {
    // ... (This component's code remains the same)
    const blockchainUrl = "https://sepolia.etherscan.io/tx/0x...";
    const linkedInShareUrl = () => { /* ... */ };
    return (
        <div className="certificate-view">
            {/* ... */}
        </div>
    );
};

// --- Main Dashboard Controller ---
const Dashboard = ({ user, onLogout }) => {
    const [currentView, setCurrentView] = useState('home');
    const [courses, setCourses] = useState([]);
    const [leaderboard, setLeaderboard] = useState([]);
    const [loading, setLoading] = useState(true); // Start as true
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [currentUser, setCurrentUser] = useState(user);
    const [viewCertificate, setViewCertificate] = useState(null);

    // This useEffect hook now correctly fetches data once when the component mounts.
    useEffect(() => {
        const fetchData = async () => {
            console.log("Starting to fetch dashboard data...");
            try {
                const [coursesRes, leaderboardRes] = await Promise.all([
                    fetch('http://localhost:5000/api/courses'),
                    fetch('http://localhost:5000/api/leaderboard')
                ]);

                if (!coursesRes.ok || !leaderboardRes.ok) {
                    throw new Error('Network response was not ok');
                }

                const coursesData = await coursesRes.json();
                const leaderboardData = await leaderboardRes.json();
                
                setCourses(coursesData);
                setLeaderboard(leaderboardData);
                console.log("Data fetched successfully!");

            } catch (error) {
                console.error("Failed to fetch dashboard data:", error);
            } finally {
                // This block will run regardless of success or failure, fixing the loading issue.
                setLoading(false);
                console.log("Loading finished.");
            }
        };

        fetchData();
    }, []); // The empty array ensures this runs only once.

    const handleQuizComplete = (updatedUser) => {
        setCurrentUser(updatedUser);
        const course = selectedCourse;
        const completedLessons = updatedUser.completedLessons || [];
        const completedInCourse = completedLessons.filter(lessonId =>
            course.lessons.some(l => l._id === lessonId)
        );
        if (completedInCourse.length === course.lessons.length) {
            setViewCertificate(course);
        }
    };

    const renderContent = () => {
        // ... (The rest of the rendering logic remains the same)
        if (viewCertificate) {
            return <Certificate user={currentUser} course={viewCertificate} onBack={() => setViewCertificate(null)} />;
        }
        if (selectedCourse) {
            return <CourseView course={selectedCourse} user={currentUser} onBack={() => setSelectedCourse(null)} onQuizComplete={handleQuizComplete} />;
        }
        switch (currentView) {
            case 'courses':
                return (
                    <div className="courses-page">
                        <button onClick={() => setCurrentView('home')} className="back-button">← Back to Home</button>
                        <h3>Available Courses</h3>
                        <div className="course-list">
                            {loading ? (
                                <p>Loading courses...</p>
                            ) : (
                                courses.map(course => (
                                    <div key={course._id} className="course-card" onClick={() => setSelectedCourse(course)}>
                                        <img src={course.imageUrl} alt={course.title} className="course-image" />
                                        <div className="course-text"><h4>{course.title}</h4><p>{course.description}</p></div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                );
            case 'achievements':
                return <AchievementsPage user={currentUser} leaderboard={leaderboard} onBack={() => setCurrentView('home')} />;
            case 'careerHub':
                return <CareerHub user={currentUser} onBack={() => setCurrentView('home')} onProfileUpdate={setCurrentUser} />;
            case 'home':
            default:
                return <DashboardHome user={currentUser} setView={setCurrentView} />;
        }
    };

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h2>Smart Education Platform</h2>
                <button onClick={onLogout} className="logout-button">Log Out</button>
            </header>
            <main className="dashboard-main-content">
                {renderContent()}
            </main>
        </div>
    );
};

export default Dashboard;