import React, { useState, useEffect } from 'react';

const QUICK_KEYWORDS = [
  'plumber', 'electrician', 'hair salon', 'auto repair', 'dentist',
  'restaurant', 'landscaping', 'cleaning service', 'dog groomer', 'bakery',
  'tattoo shop', 'yoga studio', 'massage therapy', 'roofing', 'pest control',
];

export default function SearchPanel({ onSearch, isSearching, progress }) {
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState({ lat: 28.5383, lng: -81.3792, label: 'Orlando, FL' });
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState('');

  useEffect(() => {
    // Try to get user's location on mount
    if (navigator.geolocation) {
      setGeoLoading(true);
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude, label: 'Your Location' });
          setGeoLoading(false);
        },
        () => {
          setGeoLoading(false);
          setGeoError('Using default: Orlando, FL');
        },
        { timeout: 6000 }
      );
    }
  }, []);

  const handleSubmit = () => {
    if (!keyword.trim() || isSearching) return;
    onSearch({ keyword: keyword.trim(), lat: location.lat, lng: location.lng });
  };

  return (
    <section className="search-panel">
      <div className="search-headline">
        <h2>Find Your Next Client</h2>
        <p>Search for a business type within 25 miles. We'll find ones with no website — your opportunity.</p>
      </div>

      <div className="search-bar">
        <div className="search-input-wrap">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder='e.g. "plumber" or "hair salon"'
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            disabled={isSearching}
          />
        </div>
        <div className="location-badge">
          <span className="loc-dot" />
          <span>{geoLoading ? 'Detecting location...' : location.label}</span>
          {geoError && <span className="loc-note">{geoError}</span>}
        </div>
        <button
          className="btn-primary search-btn"
          onClick={handleSubmit}
          disabled={!keyword.trim() || isSearching}
        >
          {isSearching ? 'Searching...' : 'Find Leads'}
        </button>
      </div>

      {isSearching && (
        <div className="progress-bar-wrap">
          <div className="progress-stage">{progress.stage}</div>
          {progress.total > 0 && (
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${(progress.current / progress.total) * 100}%` }}
              />
            </div>
          )}
          {progress.total > 0 && (
            <div className="progress-count">{progress.current} / {progress.total} checked</div>
          )}
        </div>
      )}

      <div className="quick-tags">
        <span className="quick-label">Quick picks:</span>
        {QUICK_KEYWORDS.map((kw) => (
          <button
            key={kw}
            className={`tag ${keyword === kw ? 'tag-active' : ''}`}
            onClick={() => setKeyword(kw)}
            disabled={isSearching}
          >
            {kw}
          </button>
        ))}
      </div>
    </section>
  );
}
