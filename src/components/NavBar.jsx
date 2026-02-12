import React from 'react';
import { Home, Globe, Settings, User } from 'lucide-react';
import './NavBar.css';

const NavBar = ({ activeTab, onTabChange }) => {
    const tabs = [
        { id: 'home', icon: Home, label: 'Home' },
        { id: 'servers', icon: Globe, label: 'Servers' },
        { id: 'settings', icon: Settings, label: 'Settings' },
        { id: 'profile', icon: User, label: 'Profile' },
    ];

    return (
        <div className="navbar glass">
            {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                    <button
                        key={tab.id}
                        className={`nav-item ${isActive ? 'active' : ''}`}
                        onClick={() => onTabChange(tab.id)}
                    >
                        <Icon size={24} className="nav-icon" />
                        <span className="nav-label">{tab.label}</span>
                        {isActive && <div className="nav-indicator" />}
                    </button>
                );
            })}
        </div>
    );
};

export default NavBar;
