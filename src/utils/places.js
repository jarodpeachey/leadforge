// Google Places API utilities
// Uses the Places API (New) via a CORS proxy approach
// NOTE: For production, you should proxy these calls through a backend to protect your API key

export const GOOGLE_MAPS_CORS_PROXY = 'https://maps.googleapis.com';

/**
 * Search for businesses using Google Places Text Search API
 * Returns businesses within ~25 miles (40km) of the given location
 */
export async function searchBusinesses(keyword, lat, lng, apiKey) {
  const radius = 40000; // 25 miles in meters

  const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(keyword)}&location=${lat},${lng}&radius=${radius}&key=${apiKey}`;

  // We need a server-side proxy because Google Places API doesn't support CORS
  // For this app, we'll use a workaround with the Places JavaScript API loaded dynamically
  throw new Error('USE_JS_API');
}

/**
 * Load Google Maps JavaScript API dynamically
 */
export function loadGoogleMapsAPI(apiKey) {
  return new Promise((resolve, reject) => {
    if (window.google && window.google.maps && window.google.maps.places) {
      resolve(window.google);
      return;
    }

    // Remove existing script if any
    const existing = document.getElementById('google-maps-script');
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.id = 'google-maps-script';
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&callback=__gmapsCallback`;
    script.async = true;
    script.defer = true;

    window.__gmapsCallback = () => {
      resolve(window.google);
      delete window.__gmapsCallback;
    };

    script.onerror = () => reject(new Error('Failed to load Google Maps API. Check your API key.'));
    document.head.appendChild(script);
  });
}

/**
 * Search businesses near a location using Places JS API
 */
export function searchNearbyBusinesses(keyword, lat, lng) {
  return new Promise((resolve, reject) => {
    const mapDiv = document.createElement('div');
    mapDiv.style.display = 'none';
    document.body.appendChild(mapDiv);

    const map = new window.google.maps.Map(mapDiv, {
      center: { lat, lng },
      zoom: 12,
    });

    const service = new window.google.maps.places.PlacesService(map);
    const location = new window.google.maps.LatLng(lat, lng);

    const request = {
      query: keyword,
      location,
      radius: 40000, // 25 miles
      fields: ['place_id', 'name', 'formatted_address', 'types', 'rating', 'user_ratings_total', 'photos'],
    };

    service.textSearch(request, (results, status) => {
      document.body.removeChild(mapDiv);

      if (status === window.google.maps.places.PlacesServiceStatus.OK) {
        resolve(results || []);
      } else if (status === window.google.maps.places.PlacesServiceStatus.ZERO_RESULTS) {
        resolve([]);
      } else {
        reject(new Error(`Places search failed: ${status}`));
      }
    });
  });
}

/**
 * Get place details including website
 */
export function getPlaceDetails(placeId) {
  return new Promise((resolve, reject) => {
    const mapDiv = document.createElement('div');
    mapDiv.style.display = 'none';
    document.body.appendChild(mapDiv);

    const map = new window.google.maps.Map(mapDiv, { center: { lat: 0, lng: 0 }, zoom: 1 });
    const service = new window.google.maps.places.PlacesService(map);

    service.getDetails(
      {
        placeId,
        fields: ['name', 'website', 'formatted_phone_number', 'formatted_address', 'types', 'rating', 'user_ratings_total', 'photos', 'opening_hours', 'editorial_summary'],
      },
      (result, status) => {
        document.body.removeChild(mapDiv);
        if (status === window.google.maps.places.PlacesServiceStatus.OK) {
          resolve(result);
        } else {
          reject(new Error(`Place details failed: ${status}`));
        }
      }
    );
  });
}

/**
 * Filter businesses that don't have websites
 */
export function filterNoWebsite(businesses) {
  return businesses.filter((b) => !b.website);
}

/**
 * Get a human-readable category from Google place types
 */
export function getCategory(types = []) {
  const typeMap = {
    restaurant: 'Restaurant',
    food: 'Food & Dining',
    cafe: 'Café',
    bar: 'Bar & Lounge',
    store: 'Retail Store',
    shop: 'Shop',
    salon: 'Salon',
    beauty_salon: 'Beauty Salon',
    hair_care: 'Hair Care',
    gym: 'Fitness & Gym',
    health: 'Health & Wellness',
    doctor: 'Medical Practice',
    dentist: 'Dental Practice',
    lawyer: 'Law Office',
    accounting: 'Accounting',
    real_estate_agency: 'Real Estate',
    car_repair: 'Auto Repair',
    plumber: 'Plumbing',
    electrician: 'Electrical',
    contractor: 'Contractor',
    painter: 'Painting',
    pet_store: 'Pet Services',
    veterinary_care: 'Veterinary',
    florist: 'Florist',
    bakery: 'Bakery',
    lodging: 'Hotel & Lodging',
    spa: 'Spa & Wellness',
    clothing_store: 'Clothing',
    jewelry_store: 'Jewelry',
    furniture_store: 'Furniture',
    hardware_store: 'Hardware',
    pharmacy: 'Pharmacy',
    insurance_agency: 'Insurance',
    travel_agency: 'Travel',
    moving_company: 'Moving Company',
    cleaning: 'Cleaning Services',
    landscaping: 'Landscaping',
    photographer: 'Photography',
    church: 'Religious Organization',
    school: 'Education',
    child_care: 'Child Care',
    night_club: 'Nightclub',
  };

  for (const type of types) {
    if (typeMap[type]) return typeMap[type];
  }
  return 'Local Business';
}
