import React from 'react';
import { X, Shield, Zap, Globe, Lock } from 'lucide-react';
import './SettingsModal.css';

const SettingsModal = ({ isOpen, onClose }) => {
    return (
        <div className={`settings-modal-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}>
            <div className="settings-modal" onClick={e => e.stopPropagation()}>
                <div className="settings-header">
                    <h2>Settings</h2>
                    <button className="close-btn" onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>

                <div className="settings-content">
                    <div className="setting-group">
                        <h3 className="group-title">Connection</h3>

                        <div className="setting-item">
                            <div className="setting-icon-wrapper">
                                <Shield size={20} />
                            </div>
                            <div className="setting-info">
                                <span className="setting-name">Protocol</span>
                                <span className="setting-desc">WireGuard (Recommended)</span>
                            </div>
                            <div className="setting-action">
                                <span className="badge">AUTO</span>
                            </div>
                        </div>

                        <div className="setting-item">
                            <div className="setting-icon-wrapper">
                                <Zap size={20} />
                            </div>
                            <div className="setting-info">
                                <span className="setting-name">Kill Switch</span>
                                <span className="setting-desc">Block internet if VPN drops</span>
                            </div>
                            <label className="switch">
                                <input type="checkbox" />
                                <span className="slider round"></span>
                            </label>
                        </div>
                    </div>

                    <div className="setting-group">
                        <h3 className="group-title">Preferences</h3>

                        <div className="setting-item">
                            <div className="setting-icon-wrapper">
                                <Globe size={20} />
                            </div>
                            <div className="setting-info">
                                <span className="setting-name">Auto-Connect</span>
                                <span className="setting-desc">Connect on app launch</span>
                            </div>
                            <label className="switch">
                                <input type="checkbox" defaultChecked />
                                <span className="slider round"></span>
                            </label>
                        </div>

                        <div className="setting-item">
                            <div className="setting-icon-wrapper">
                                <Lock size={20} />
                            </div>
                            <div className="setting-info">
                                <span className="setting-name">Split Tunneling</span>
                                <span className="setting-desc">Select apps to bypass VPN</span>
                            </div>
                            <div className="setting-action">
                                <span className="arrow">›</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="settings-footer">
                    <p>Version 2.4.0 (Build 2025)</p>
                </div>
            </div>
        </div>
    );
};

export default SettingsModal;
