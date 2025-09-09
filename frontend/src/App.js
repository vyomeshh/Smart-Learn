import React, { useState } from 'react';
import './App.css';
import Dashboard from './Dashboard'; // We will create this component next

// --- Registration Form Component ---
const RegisterForm = ({ setView }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('Student');
    const [message, setMessage] = useState('');

    const handleRegister = async (e) => {
        e.preventDefault();
        setMessage('Registering...');
        try {
            const response = await fetch('http://localhost:5000/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password, role }),
            });
            const data = await response.json();
            if (response.ok) {
                setMessage(`Success! User ${data.name} registered. Please log in.`);
            } else {
                setMessage(`Error: ${data.message}`);
            }
        } catch (error) {
            setMessage('Error: Could not connect to the server.');
        }
    };

    return (
        <form className="auth-form" onSubmit={handleRegister}>
            <h2>Create Your Account</h2>
            <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="Student">Student</option>
                <option value="Teacher">Teacher</option>
                <option value="Parent">Parent</option>
            </select>
            <button type="submit">Register</button>
            {message && <p className="message">{message}</p>}
            <p className="form-switcher">Already have an account? <span onClick={() => setView('login')}>Log In</span></p>
        </form>
    );
};

// --- Login Form Component ---
const LoginForm = ({ setView, onLoginSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage('Logging in...');
        try {
            const response = await fetch('http://localhost:5000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            const data = await response.json();
            if (response.ok) {
                // On successful login, call the function passed from App.js
                onLoginSuccess(data.user);
            } else {
                setMessage(data.message);
            }
        } catch (error) {
            setMessage('Error: Could not connect to the server.');
        }
    };

    return (
        <form className="auth-form" onSubmit={handleLogin}>
            <h2>Welcome Back!</h2>
            <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="submit">Log In</button>
            {message && <p className="message">{message}</p>}
            <p className="form-switcher">Don't have an account? <span onClick={() => setView('register')}>Register</span></p>
        </form>
    );
};

// --- Main App Component ---
function App() {
    const [user, setUser] = useState(null); // This state will hold the logged-in user's data
    const [currentView, setCurrentView] = useState('register');

    // This function sets the user data in the state, effectively logging them in
    const handleLoginSuccess = (userData) => {
        setUser(userData);
    };

    // This function clears the user data, logging them out
    const handleLogout = () => {
        setUser(null);
        setCurrentView('register'); // Go back to the registration screen after logout
    };

    return (
        <div className="App">
            <header className="App-header">
                {/* This is the crucial logic: */}
                {/* If 'user' exists in state, show the Dashboard. */}
                {/* Otherwise, show the login/register forms. */}
                {user ? (
                    <Dashboard user={user} onLogout={handleLogout} />
                ) : (
                    <>
                        <h1>Smart Education Platform</h1>
                        {currentView === 'register' ? (
                            <RegisterForm setView={setCurrentView} />
                        ) : (
                            <LoginForm setView={setCurrentView} onLoginSuccess={handleLoginSuccess} />
                        )}
                    </>
                )}
            </header>
        </div>
    );
}

export default App;