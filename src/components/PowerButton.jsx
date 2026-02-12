import React from 'react';
import { Power } from 'lucide-react';
import './PowerButton.css';

const PowerButton = ({ status, onClick }) => {
    const isConnected = status === 'connected';
    const isConnecting = status === 'connecting';

    return (
        <div className="button-zone">
            <div className={`ring ring-1 ${isConnected ? 'active' : ''}`}></div>
            <div className={`ring ring-2 ${isConnected ? 'active' : ''}`}></div>
            <button
                className={`power-btn ${isConnected ? 'active' : ''}`}
                onClick={onClick}
                disabled={isConnecting}
            >
                <Power className={`power-icon ${isConnected ? 'active' : ''}`} />
            </button>
        </div>
    );
};

export default PowerButton;
