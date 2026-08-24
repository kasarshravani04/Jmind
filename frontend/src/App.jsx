import { useState } from 'react';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import ChatPage from './components/ChatPage';

export default function App() {
    const [currentView, setCurrentView] = useState('landing'); // 'landing', 'auth', 'chat'
    const [user, setUser] = useState(null);

    const handleLoginSuccess = (userData) => {
        setUser(userData);
        setCurrentView('chat');
    };

    const handleLogout = () => {
        setUser(null);
        setCurrentView('landing');
    };

    if (currentView === 'landing') {
        return <LandingPage onLogin={() => setCurrentView('auth')} />;
    }

    if (currentView === 'auth') {
        return <AuthPage onAuthSuccess={handleLoginSuccess} onBack={() => setCurrentView('landing')} />;
    }

    return <ChatPage user={user} onLogout={handleLogout} />;
}