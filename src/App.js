import React, { useState, useCallback } from 'react';
import { loadGoogleMapsAPI, searchNearbyBusinesses, getPlaceDetails, getCategory } from './utils/places';
import { generateHeroHTML, generateEmailBody } from './utils/heroGenerator';
import SearchPanel from './components/SearchPanel';
import ResultsPanel from './components/ResultsPanel';
import LeadModal from './components/LeadModal';
import ApiKeySetup from './components/ApiKeySetup';
import './App.css';

function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('gplaces_key') || '');
  const [isSearching, setIsSearching] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0, stage: '' });
  const [leads, setLeads] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const handleSaveKey = (key) => {
    localStorage.setItem('gplaces_key', key);
    setApiKey(key);
  };

  const handleSearch = useCallback(async ({ keyword, lat, lng }) => {
    setIsSearching(true);
    setLeads([]);
    setError('');
    setHasSearched(true);
    setProgress({ current: 0, total: 0, stage: 'Loading Google Maps API...' });

    try {
      await loadGoogleMapsAPI(apiKey);

      setProgress({ current: 0, total: 0, stage: `Searching for "${keyword}" near you...` });
      const results = await searchNearbyBusinesses(keyword, lat, lng);

      if (results.length === 0) {
        setError('No businesses found for that keyword. Try a broader search term.');
        setIsSearching(false);
        return;
      }

      setProgress({ current: 0, total: results.length, stage: 'Checking for websites...' });

      const leadsFound = [];
      for (let i = 0; i < results.length; i++) {
        const place = results[i];
        setProgress({ current: i + 1, total: results.length, stage: `Checking ${place.name}...` });

        try {
          const details = await getPlaceDetails(place.place_id);

          // Only include businesses WITHOUT a website
          if (!details.website) {
            const category = getCategory(details.types || place.types || []);
            const lead = {
              id: place.place_id,
              name: details.name || place.name,
              address: details.formatted_address || place.formatted_address || '',
              phone: details.formatted_phone_number || '',
              category,
              rating: details.rating || null,
              reviews: details.user_ratings_total || 0,
              types: details.types || [],
              heroHTML: null,
              emailDraft: null,
            };
            lead.heroHTML = generateHeroHTML(lead);
            lead.emailDraft = generateEmailBody(lead);
            leadsFound.push(lead);
            // Update leads in real time
            setLeads([...leadsFound]);
          }
        } catch (detailErr) {
          // Skip places we can't get details for
          console.warn('Could not get details for', place.name, detailErr);
        }

        // Small delay to avoid hitting rate limits
        await new Promise((r) => setTimeout(r, 120));
      }

      if (leadsFound.length === 0) {
        setError(`All ${results.length} businesses found already have websites. Try a different keyword.`);
      }
    } catch (err) {
      console.error(err);
      if (err.message.includes('InvalidKeyMapError') || err.message.includes('ApiNotActivatedMapError') || err.message.includes('Failed to load')) {
        setError('Invalid API key or the Places API is not enabled. Please check your key and try again.');
      } else {
        setError(err.message || 'An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsSearching(false);
      setProgress({ current: 0, total: 0, stage: '' });
    }
  }, [apiKey]);

  if (!apiKey) {
    return <ApiKeySetup onSave={handleSaveKey} />;
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-mark">LF</div>
            <div>
              <h1 className="brand-name">LeadForge</h1>
              <p className="brand-sub">Find websiteless businesses · Generate hero pages · Close deals</p>
            </div>
          </div>
          <button className="btn-ghost" onClick={() => setApiKey('')}>
            ⚙ API Key
          </button>
        </div>
      </header>

      <main className="app-main">
        <SearchPanel
          onSearch={handleSearch}
          isSearching={isSearching}
          progress={progress}
        />

        {error && (
          <div className="error-banner">
            <span className="error-icon">⚠</span>
            <span>{error}</span>
            <button onClick={() => setError('')}>✕</button>
          </div>
        )}

        {(leads.length > 0 || hasSearched) && !isSearching && (
          <ResultsPanel
            leads={leads}
            onSelect={setSelectedLead}
          />
        )}
      </main>

      {selectedLead && (
        <LeadModal
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
        />
      )}
    </div>
  );
}

export default App;
