import React, { useState, useRef } from 'react';
import { generateEmailBody } from '../utils/heroGenerator';

const TABS = ['Hero Preview', 'HTML Code', 'Email Pitch'];

export default function LeadModal({ lead, onClose }) {
  const [activeTab, setActiveTab] = useState(0);
  const [senderName, setSenderName] = useState('');
  const [copied, setCopied] = useState('');
  const iframeRef = useRef(null);

  const email = generateEmailBody(lead, senderName || 'Your Name');

  const copyToClipboard = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(''), 2000);
    } catch {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(label);
      setTimeout(() => setCopied(''), 2000);
    }
  };

  const downloadHTML = () => {
    const blob = new Blob([lead.heroHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${lead.name.replace(/\s+/g, '-').toLowerCase()}-hero.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const openMailto = () => {
    const subject = encodeURIComponent(email.subject);
    const body = encodeURIComponent(email.body);
    window.open(`mailto:?subject=${subject}&body=${body}`);
  };

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-lead-info">
            <div className="modal-avatar">{lead.name.charAt(0)}</div>
            <div>
              <h2 className="modal-lead-name">{lead.name}</h2>
              <p className="modal-lead-meta">{lead.category} · {lead.address}</p>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-tabs">
          {TABS.map((tab, i) => (
            <button
              key={tab}
              className={`modal-tab ${activeTab === i ? 'modal-tab-active' : ''}`}
              onClick={() => setActiveTab(i)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="modal-body">
          {activeTab === 0 && (
            <div className="tab-hero">
              <div className="hero-preview-bar">
                <span className="preview-label">🎨 Generated Hero Page</span>
                <div className="preview-actions">
                  <button className="btn-ghost-sm" onClick={downloadHTML}>⬇ Download HTML</button>
                  <button className="btn-ghost-sm" onClick={() => copyToClipboard(lead.heroHTML, 'html')}>
                    {copied === 'html' ? '✓ Copied!' : '⧉ Copy HTML'}
                  </button>
                </div>
              </div>
              <div className="iframe-wrap">
                <iframe
                  ref={iframeRef}
                  title="Hero Preview"
                  srcDoc={lead.heroHTML}
                  className="hero-iframe"
                  sandbox="allow-same-origin"
                />
              </div>
            </div>
          )}

          {activeTab === 1 && (
            <div className="tab-code">
              <div className="code-bar">
                <span>hero.html — ready to send or deploy</span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button className="btn-ghost-sm" onClick={downloadHTML}>⬇ Download</button>
                  <button className="btn-ghost-sm" onClick={() => copyToClipboard(lead.heroHTML, 'code')}>
                    {copied === 'code' ? '✓ Copied!' : '⧉ Copy'}
                  </button>
                </div>
              </div>
              <pre className="code-block">{lead.heroHTML}</pre>
            </div>
          )}

          {activeTab === 2 && (
            <div className="tab-email">
              <div className="email-sender-row">
                <label className="sender-label">Your name (for the email):</label>
                <input
                  type="text"
                  className="sender-input"
                  placeholder="e.g. Jane Smith"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                />
              </div>

              <div className="email-card">
                <div className="email-field">
                  <span className="email-field-label">Subject</span>
                  <div className="email-field-value">{email.subject}</div>
                </div>
                <div className="email-divider" />
                <div className="email-field">
                  <span className="email-field-label">Body</span>
                  <pre className="email-body">{email.body}</pre>
                </div>
              </div>

              <div className="email-actions">
                <button
                  className="btn-primary"
                  onClick={() => copyToClipboard(`Subject: ${email.subject}\n\n${email.body}`, 'email')}
                >
                  {copied === 'email' ? '✓ Copied to Clipboard!' : '⧉ Copy Email'}
                </button>
                <button className="btn-ghost" onClick={openMailto}>
                  ✉ Open in Mail App
                </button>
              </div>

              <p className="email-tip">
                💡 <strong>Pro tip:</strong> Attach the downloaded hero.html when you send this. Seeing a real mockup dramatically increases response rates.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
