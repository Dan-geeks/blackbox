import React, { useState } from 'react';
import { ChevronRight, X } from 'lucide-react';
import './ServerSheet.css';

const servers = [
    { id: 'us', name: 'New York, USA', countryCode: 'us', ping: 32 },
    { id: 'uk', name: 'London, UK', countryCode: 'gb', ping: 85 },
    { id: 'de', name: 'Frankfurt, DE', countryCode: 'de', ping: 94 },
    { id: 'jp', name: 'Tokyo, JP', countryCode: 'jp', ping: 140 },
    { id: 'sg', name: 'Singapore, SG', countryCode: 'sg', ping: 180 },
    { id: 'ca', name: 'Toronto, CA', countryCode: 'ca', ping: 45 },
];

const ServerSheet = ({ currentServer, onSelectServer }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleSelect = (server) => {
        onSelectServer(server);
        setIsOpen(false);
    };

    return (
        <>
            {/* Bottom Sheet Trigger */}
            <div className="bottom-sheet" onClick={() => setIsOpen(true)}>
                <div className="sheet-handle"></div>
                <div className="current-server">
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <img
                            src={`https://flagcdn.com/w40/${currentServer.countryCode || 'us'}.png`}
                            alt="flag"
                            className="flag-icon"
                            style={{ width: 24, height: 'auto', marginRight: 10, borderRadius: 2 }}
                        />
                        <div className="server-meta">
                            <span className="server-title">{currentServer.name}</span>
                            <span className="server-ping">Protocol: WireGuard • {currentServer.ping}ms</span>
                        </div>
                    </div>
                    <ChevronRight className="chevron" size={20} style={{ transform: 'rotate(-90deg)' }} />
                </div>
            </div>

            {/* Modal */}
            <div className={`server-modal ${isOpen ? 'open' : ''}`}>
                <div className="modal-header">
                    <span>Select Location</span>
                    <button className="close-btn" onClick={(e) => { e.stopPropagation(); setIsOpen(false); }}>
                        <X size={24} />
                    </button>
                </div>
                <div className="server-list">
                    {servers.map((server) => (
                        <div key={server.id} className="server-item" onClick={() => handleSelect(server)}>
                            <img
                                src={`https://flagcdn.com/w40/${server.countryCode}.png`}
                                alt={server.name}
                                className="flag-icon"
                                style={{ width: 24, height: 'auto', marginRight: 10, borderRadius: 2 }}
                            />
                            <span className="server-name">{server.name}</span>
                            <div className="ping-dot"></div>
                            <span className="ping-val">{server.ping}ms</span>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default ServerSheet;
