import React, { useState, useEffect } from 'react';
import { Menu, Gift } from 'lucide-react';
import PowerButton from './components/PowerButton';
import SpeedGraph from './components/SpeedGraph';
import ServerSheet from './components/ServerSheet';
import StatsDisplay from './components/StatsDisplay';
import SettingsModal from './components/SettingsModal';
import PremiumModal from './components/PremiumModal';
import './App.css';

const REAL_IP = "104.22.58.192";
const MASKED_IP = "45.11.90.221";

function App() {
  const [connectionState, setConnectionState] = useState('disconnected'); // disconnected, connecting, connected
  const [currentServer, setCurrentServer] = useState({ id: 'us', name: 'New York, USA', countryCode: 'us', ping: 32 });
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isPremiumOpen, setIsPremiumOpen] = useState(false);

  const isConnected = connectionState === 'connected';
  const isConnecting = connectionState === 'connecting';

  const handlePowerClick = () => {
    if (connectionState === 'disconnected') {
      setConnectionState('connecting');
      setTimeout(() => {
        setConnectionState('connected');
      }, 1500);
    } else if (connectionState === 'connected') {
      setConnectionState('disconnected');
    }
  };

  const handleServerSelect = (server) => {
    setCurrentServer(server);
    if (isConnected) {
      // Simulate rerouting
    }
  };

  return (
    <div className="app-container">

      {/* Top Bar */}
      <div className="top-bar">
        <button className="menu-btn" onClick={() => setIsSettingsOpen(true)}>
          <Menu className="menu-icon" size={24} />
        </button>
        <div className="ip-display">
          <div className="ip-label">Public IP</div>
          <div className={`ip-address ${isConnected ? 'secured' : 'exposed'}`}>
            <img
              src={`https://flagcdn.com/w40/${isConnected ? (currentServer.countryCode || 'us') : 'ke'}.png`}
              alt="flag"
              className="ip-flag"
              style={{ width: 24, height: 'auto', borderRadius: 2 }}
            />
            {isConnected ? MASKED_IP : REAL_IP}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={`main-content ${isConnected ? 'state-connected' : ''}`}>
        <div
          className="status-text"
          style={{
            color: isConnected ? 'var(--active-color)' : isConnecting ? 'var(--busy-color)' : 'var(--text-color)'
          }}
        >
          {isConnected ? (
            <>CONNECTED TO {currentServer.name.toUpperCase()}</>
          ) : isConnecting ? 'HANDSHAKING...' : 'TAP TO CONNECT'}
        </div>

        <PowerButton status={connectionState} onClick={handlePowerClick} />

        {/* Premium Trigger Banner */}
        {!isConnected && !isConnecting && (
          <div className="premium-banner" onClick={() => setIsPremiumOpen(true)}>
            <div className="banner-icon-bg">
              <Gift size={28} className="gift-icon" />
            </div>
            <div className="banner-text">
              <span className="banner-title">Start with 3 days free</span>
              <span className="banner-subtitle">No ads • Faster speed • Secure 10 devices</span>
            </div>
          </div>
        )}

        {/* Stats Display - Only visible when connected */}
        <StatsDisplay isConnected={isConnected} server={currentServer} />
      </div>

      {/* Graph */}
      <SpeedGraph isConnected={isConnected} />

      {/* Bottom Sheet */}
      <ServerSheet
        currentServer={currentServer}
        onSelectServer={handleServerSelect}
      />

      {/* Modals */}
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
      <PremiumModal isOpen={isPremiumOpen} onClose={() => setIsPremiumOpen(false)} />

    </div>
  );
}

export default App;
