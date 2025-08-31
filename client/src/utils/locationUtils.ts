// Utility functions for geolocation and distance calculations

export interface Coordinates {
  latitude: number;
  longitude: number;
}

// Calculate distance between two coordinates using Haversine formula
export function calculateDistance(coord1: Coordinates, coord2: Coordinates): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (coord2.latitude - coord1.latitude) * Math.PI / 180;
  const dLon = (coord2.longitude - coord1.longitude) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(coord1.latitude * Math.PI / 180) * Math.cos(coord2.latitude * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

// Get user's current location
export function getCurrentLocation(): Promise<Coordinates> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log('Geolocation success:', {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy
        });
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      (error) => {
        console.error('Geolocation error:', {
          code: error.code,
          message: error.message
        });
        reject(error);
      },
      {
        enableHighAccuracy: false, // Less accurate but faster
        timeout: 15000, // Increased timeout
        maximumAge: 300000 // 5 minutes
      }
    );
  });
}

// Extract coordinates from Google Maps URL
export function extractCoordinatesFromUrl(googleMapsUrl: string): Coordinates | null {
  try {
    // Handle various Google Maps URL formats with coordinates
    const patterns = [
      /@(-?\d+\.\d+),(-?\d+\.\d+)/, // @lat,lng format
      /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/, // !3dlat!4dlng format
      /q=(-?\d+\.\d+),(-?\d+\.\d+)/, // q=lat,lng format
      /ll=(-?\d+\.\d+),(-?\d+\.\d+)/, // ll=lat,lng format
      /center=(-?\d+\.\d+),(-?\d+\.\d+)/, // center=lat,lng format
    ];

    for (const pattern of patterns) {
      const match = googleMapsUrl.match(pattern);
      if (match) {
        const latitude = parseFloat(match[1]);
        const longitude = parseFloat(match[2]);
        if (!isNaN(latitude) && !isNaN(longitude)) {
          return { latitude, longitude };
        }
      }
    }

    return null;
  } catch (error) {
    console.error('Error extracting coordinates from URL:', error);
    return null;
  }
}

// Extract location name from Google Maps URL for geocoding
export function extractLocationFromUrl(googleMapsUrl: string): string | null {
  try {
    // Handle q= parameter (search query)
    const qMatch = googleMapsUrl.match(/[?&]q=([^&]+)/);
    if (qMatch) {
      const query = decodeURIComponent(qMatch[1].replace(/\+/g, ' '));
      // Clean up the query to get location name
      const cleanQuery = query.replace(/^(Pharmacie|Pharmacy)\s+/i, '').trim();
      return cleanQuery;
    }

    // Handle place/ URLs
    const placeMatch = googleMapsUrl.match(/\/place\/([^\/]+)/);
    if (placeMatch) {
      const place = decodeURIComponent(placeMatch[1].replace(/\+/g, ' '));
      return place;
    }

    return null;
  } catch (error) {
    console.error('Error extracting location from URL:', error);
    return null;
  }
}

// Geocode address to coordinates (fallback method)
export async function geocodeAddress(address: string): Promise<Coordinates | null> {
  try {
    // Using OpenStreetMap Nominatim API as fallback
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`
    );
    const data = await response.json();
    
    if (data && data.length > 0) {
      return {
        latitude: parseFloat(data[0].lat),
        longitude: parseFloat(data[0].lon)
      };
    }
    
    return null;
  } catch (error) {
    console.error('Error geocoding address:', error);
    return null;
  }
}

// Format distance for display
export function formatDistance(distance: number): string {
  if (distance < 1) {
    return `${Math.round(distance * 1000)}m`;
  } else if (distance < 10) {
    return `${distance.toFixed(1)}km`;
  } else {
    return `${Math.round(distance)}km`;
  }
}