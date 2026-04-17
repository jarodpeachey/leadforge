import React from 'react';

export default function ResultsPanel({ leads, onSelect }) {
  if (leads.length === 0) {
    return (
      <div className="results-empty">
        <div className="empty-icon">🎯</div>
        <h3>No websiteless businesses found</h3>
        <p>All results had websites, or no results matched. Try a different keyword.</p>
      </div>
    );
  }

  return (
    <section className="results-section">
      <div className="results-header">
        <div>
          <h2 className="results-title">
            <span className="results-count">{leads.length}</span> Leads Found
          </h2>
          <p className="results-sub">These businesses have no website — they need you.</p>
        </div>
      </div>
      <div className="leads-grid">
        {leads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}

function LeadCard({ lead, onSelect }) {
  return (
    <div className="lead-card" onClick={() => onSelect(lead)}>
      <div className="lead-card-top">
        <div className="lead-avatar">{lead.name.charAt(0)}</div>
        <div className="lead-meta">
          <span className="lead-category">{lead.category}</span>
          {lead.rating && (
            <span className="lead-rating">⭐ {lead.rating} ({lead.reviews})</span>
          )}
        </div>
      </div>
      <h3 className="lead-name">{lead.name}</h3>
      <p className="lead-address">{lead.address}</p>
      {lead.phone && <p className="lead-phone">📞 {lead.phone}</p>}
      <div className="lead-card-footer">
        <span className="no-website-badge">⚠ No Website</span>
        <button className="btn-accent-sm">View Hero →</button>
      </div>
    </div>
  );
}
