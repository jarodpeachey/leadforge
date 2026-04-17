import React, { useState } from 'react';

export default function ApiKeySetup({ onSave }) {
  const [key, setKey] = useState('');
  const [showKey, setShowKey] = useState(false);

  return (
    <div className="setup-page">
      <div className="setup-card">
        <div className="setup-logo">LF</div>
        <h1 className="setup-title">LeadForge</h1>
        <p className="setup-sub">Find local businesses without websites and pitch them a custom homepage.</p>

        <div className="setup-divider" />

        <div className="setup-steps">
          <div className="step">
            <div className="step-num">1</div>
            <div className="step-content">
              <strong>Get a Google Places API Key</strong>
              <p>Go to <a href="https://console.cloud.google.com/" target="_blank" rel="noreferrer">console.cloud.google.com</a>, create a project, and enable the <em>Places API</em>.</p>
            </div>
          </div>
          <div className="step">
            <div className="step-num">2</div>
            <div className="step-content">
              <strong>Restrict your key (recommended)</strong>
              <p>Under API restrictions, limit the key to "Places API" and set HTTP referrer restrictions to your domain.</p>
            </div>
          </div>
          <div className="step">
            <div className="step-num">3</div>
            <div className="step-content">
              <strong>Enter your key below</strong>
              <p>Your key is stored locally in your browser and never sent to any third-party server.</p>
            </div>
          </div>
        </div>

        <div className="key-input-row">
          <input
            type={showKey ? 'text' : 'password'}
            className="key-input"
            placeholder="AIza..."
            value={key}
            onChange={(e) => setKey(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && key.trim() && onSave(key.trim())}
          />
          <button className="btn-ghost-sm" onClick={() => setShowKey(!showKey)}>
            {showKey ? '🙈' : '👁'}
          </button>
        </div>

        <button
          className="btn-primary full-width"
          disabled={!key.trim()}
          onClick={() => onSave(key.trim())}
        >
          Get Started →
        </button>

        <p className="setup-note">Free tier: ~100 searches/day. Billing required for higher volume.</p>
      </div>
    </div>
  );
}
