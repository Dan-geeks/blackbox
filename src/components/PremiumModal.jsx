import React from 'react';
import { X, Check, Shield } from 'lucide-react';
import './PremiumModal.css';

const PremiumModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="premium-modal-overlay">
            <div className="premium-modal">
                <button className="close-btn-premium" onClick={onClose}>
                    <X size={24} />
                </button>

                <div className="premium-content">
                    <div className="premium-logo-area">
                        <div className="premium-logo-circle">
                            <Shield size={40} fill="currentColor" />
                        </div>
                    </div>

                    <h1 className="premium-title">Black Friday!</h1>
                    <h2 className="premium-subtitle">39% off + 3 days free</h2>
                    <p className="premium-desc">Give BlackBox VPN a go with our free trial!</p>

                    <div className="pricing-card">
                        <div className="price-row">
                            <span className="currency">$</span>
                            <span className="amount">4.99</span>
                            <span className="period">/month</span>
                        </div>
                        <div className="price-details">
                            <span className="original-price">$99.00</span>
                            <span className="discounted-price">$59.00 for the first year</span>
                        </div>
                        <div className="trial-link">
                            🎁 See how the 3-day free trial works &gt;
                        </div>
                    </div>

                    <div className="benefits-section">
                        <p className="benefits-title">Explore BlackBox VPN benefits:</p>
                        <ul className="benefits-list">
                            <li>
                                <Check size={16} className="check-icon" />
                                <span>Connect on 10 devices with one account.</span>
                            </li>
                            <li>
                                <Check size={16} className="check-icon" />
                                <span>Blazing speeds, safer browsing.</span>
                            </li>
                            <li>
                                <Check size={16} className="check-icon" />
                                <span>Leaked password alerts.</span>
                            </li>
                            <li>
                                <Check size={16} className="check-icon" />
                                <span>Blocked ads and trackers.</span>
                            </li>
                        </ul>
                    </div>

                    <button className="cta-btn">Try for $0.00</button>

                    <button className="secondary-link">See all plans</button>

                    <div className="premium-footer">
                        <p className="footer-note">Valid for new users only.</p>
                        <p className="footer-details">
                            Subscription auto-renews every year until canceled. By continuing, you agree to our
                        </p>
                        <div className="footer-links">
                            <span>T&C</span> - <span>Subscription Terms</span> - <span>Privacy Policy</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PremiumModal;
