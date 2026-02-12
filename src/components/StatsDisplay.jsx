import React, { useEffect, useState } from 'react';
import { Clock, ArrowDown, ArrowUp } from 'lucide-react';
import './StatsDisplay.css';

const StatsDisplay = ({ isConnected, server }) => {
    const [duration, setDuration] = useState(0);
    const [download, setDownload] = useState(0);
    const [upload, setUpload] = useState(0);

    useEffect(() => {
        let interval;
        if (isConnected) {
            interval = setInterval(() => {
                setDuration(prev => prev + 1);
                // Simulate fluctuating speeds
                setDownload(Math.floor(Math.random() * (150 - 50) + 50));
                setUpload(Math.floor(Math.random() * (50 - 10) + 10));
            }, 1000);
        } else {
            setDuration(0);
            setDownload(0);
            setUpload(0);
        }
        return () => clearInterval(interval);
    }, [isConnected]);

    const formatTime = (seconds) => {
        const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
        const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${h}:${m}:${s}`;
    };

    return (
        <div className={`stats-display ${isConnected ? 'visible' : ''}`}>
            <div className="stat-item">
                <div className="stat-icon-bg location">
                    <img
                        src={`https://flagcdn.com/w40/${server?.countryCode || 'us'}.png`}
                        alt="flag"
                        style={{ width: 20, height: 'auto', borderRadius: 2 }}
                    />
                </div>
                <div className="stat-info">
                    <span className="stat-label">LOCATION</span>
                    <span className="stat-value">{server?.id?.toUpperCase() || 'US'}</span>
                </div>
            </div>

            <div className="stat-divider"></div>

            <div className="stat-item">
                <div className="stat-icon-bg">
                    <Clock size={16} className="stat-icon" />
                </div>
                <div className="stat-info">
                    <span className="stat-label">DURATION</span>
                    <span className="stat-value">{formatTime(duration)}</span>
                </div>
            </div>

            <div className="stat-divider"></div>

            <div className="stat-item">
                <div className="stat-icon-bg down">
                    <ArrowDown size={16} className="stat-icon" />
                </div>
                <div className="stat-info">
                    <span className="stat-label">DOWNLOAD</span>
                    <span className="stat-value">{download} <span style={{ fontSize: '0.7em', color: 'var(--muted-text)' }}>Mbps</span></span>
                </div>
            </div>

            <div className="stat-divider"></div>

            <div className="stat-item">
                <div className="stat-icon-bg up">
                    <ArrowUp size={16} className="stat-icon" />
                </div>
                <div className="stat-info">
                    <span className="stat-label">UPLOAD</span>
                    <span className="stat-value">{upload} <span style={{ fontSize: '0.7em', color: 'var(--muted-text)' }}>Mbps</span></span>
                </div>
            </div>
        </div>
    );
};

export default StatsDisplay;
