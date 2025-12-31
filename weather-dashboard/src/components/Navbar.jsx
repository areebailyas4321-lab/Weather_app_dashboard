
import { useContext, useState, useRef, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import Settings from './Settings';
        
const Navbar = () => {
    const { activeTab, setActiveTab, setCity, userCity } = useContext(AppContext);
    const [showSettings, setShowSettings] = useState(false);
    const settingsRef = useRef(null);

    const toggleSettings = () => {
        setShowSettings(!showSettings);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (settingsRef.current && !settingsRef.current.contains(event.target) && !event.target.closest('.nav-item')) {
                setShowSettings(false);
            }
        };

if (showSettings) {
            document.addEventListener('mousedown', handleClickOutside);
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showSettings]);

    const handleNavClick = (tabId) => {
        if (tabId === 'home') {
            setActiveTab(tabId);
            setCity('Karachi');
            setTimeout(() => scrollToSection('home'), 100);
            setShowSettings(false);
        } else if (tabId === 'dashboard') {
            setActiveTab(tabId);
            setCity(userCity);
            setTimeout(() => scrollToSection('dashboard'), 100);
            setShowSettings(false);
        } else if (tabId === 'settings') {
            // Toggle settings visibility instead of navigating
            toggleSettings();
        }
    };

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const navItems = [
        { id: 'home', icon: '🏠', label: 'Home' },
        { id: 'dashboard', icon: '📊', label: 'Dashboard' },
        // Map and Forecast removed as per request
        { id: 'settings', icon: '⚙️', label: 'Settings' },
    ];

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <span className="navbar-logo-icon">⛅</span>
                <span className="navbar-brand">WeatherApp</span>
            </div>

            <div className="navbar-right">
                {navItems.map((item) => (
                    <div
                        key={item.id}
                        className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                        onClick={() => handleNavClick(item.id)}
                        title={item.label}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <span className="nav-label">{item.label}</span>
                    </div>
                ))}
            </div>

            {showSettings && (
                <div
                    ref={settingsRef}
                    style={{
                        position: 'absolute',
                        top: '80px',
                        right: '20px',
                        zIndex: 1000,
                        minWidth: '300px'
                    }}
                >
                    <Settings />
                </div>
            )}
        </nav>
    );
};


export default Navbar;
