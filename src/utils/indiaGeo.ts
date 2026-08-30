import { IndiaSettlement, IndiaStateInfo, SettlementType } from '../types';
import { SOUTH_INDIA_STATES } from '../data/settlements/southIndia';
import { NORTH_INDIA_STATES } from '../data/settlements/northIndia';
import { WEST_CENTRAL_INDIA_STATES } from '../data/settlements/westCentralIndia';
import { EAST_NORTHEAST_INDIA_STATES } from '../data/settlements/eastNorthEastIndia';

export type IndiaCity = IndiaSettlement & {
  corporation?: string;
};

export type { IndiaSettlement, IndiaStateInfo, SettlementType };

// Bounding box for the Republic of India: Lat 6.5°N - 37.6°N, Lng 68.0°E - 97.5°E
export const INDIA_BOUNDS: [[number, number], [number, number]] = [
  [6.5, 68.0], // South-West bound (Indian Ocean / Arabian Sea)
  [37.6, 97.5], // North-East bound (Kashmir / Arunachal Pradesh)
];

// Pan-India and default center
export const INDIA_PAN_CENTER: [number, number] = [20.5937, 78.9629];
export const INDIA_DEFAULT_METRO_CENTER: [number, number] = [12.9716, 77.5946]; // Bengaluru

/**
 * Raw regional aggregation of all 28 States and 8 Union Territories
 */
const RAW_STATES_DATA: IndiaStateInfo[] = [
  ...SOUTH_INDIA_STATES,
  ...NORTH_INDIA_STATES,
  ...WEST_CENTRAL_INDIA_STATES,
  ...EAST_NORTHEAST_INDIA_STATES,
];

/**
 * Normalized dataset ensuring backwards compatibility where `cities` and `settlements`
 * contain full rich data with `corporation` populated for legacy consumers.
 */
export const INDIA_STATES_DATA: IndiaStateInfo[] = RAW_STATES_DATA.map((stateInfo) => {
  const enrichedSettlements: IndiaSettlement[] = (stateInfo.settlements || []).map((s) => ({
    ...s,
    corporation: s.administrativeBody,
  }));

  return {
    ...stateInfo,
    settlements: enrichedSettlements,
    cities: enrichedSettlements, // Backwards compatibility for existing code querying state.cities
  };
});

/**
 * Flat list of all Indian Settlements (Cities, Towns, and Villages)
 */
export const INDIA_SETTLEMENTS: IndiaSettlement[] = INDIA_STATES_DATA.flatMap(
  (s) => s.settlements
);

/**
 * Backwards compatibility alias for all settlements with corporation attribute populated
 */
export const INDIA_CITIES: IndiaCity[] = INDIA_SETTLEMENTS;

/**
 * Flattened lists by settlement tier
 */
export const INDIA_ONLY_CITIES: IndiaSettlement[] = INDIA_SETTLEMENTS.filter(
  (s) => s.type === 'City'
);

export const INDIA_ONLY_TOWNS: IndiaSettlement[] = INDIA_SETTLEMENTS.filter(
  (s) => s.type === 'Town'
);

export const INDIA_ONLY_VILLAGES: IndiaSettlement[] = INDIA_SETTLEMENTS.filter(
  (s) => s.type === 'Village'
);

/**
 * Get all 36 Indian States and Union Territories (alphabetically sorted)
 */
export function getAllStates(): string[] {
  return INDIA_STATES_DATA.map((s) => s.state).sort((a, b) => a.localeCompare(b));
}

/**
 * Get full state information by state name
 */
export function getStateInfo(stateName: string): IndiaStateInfo | undefined {
  if (!stateName) return undefined;
  return INDIA_STATES_DATA.find((s) => s.state.toLowerCase() === stateName.toLowerCase().trim());
}

/**
 * Get all districts belonging to a specific state
 */
export function getDistrictsByState(stateName: string): string[] {
  const info = getStateInfo(stateName);
  return info?.districts || [];
}

/**
 * Get all settlements belonging to a specific state with optional filter by SettlementType
 */
export function getSettlementsByState(
  stateName: string,
  typeFilter?: SettlementType | 'All'
): IndiaSettlement[] {
  const match = getStateInfo(stateName);
  if (!match) return [];
  if (!typeFilter || typeFilter === 'All') {
    return match.settlements;
  }
  return match.settlements.filter((s) => s.type === typeFilter);
}

/**
 * Backwards-compatible getter for cities belonging to a specific state
 */
export function getCitiesByState(stateName: string): IndiaSettlement[] {
  return getSettlementsByState(stateName);
}

/**
 * Get settlements belonging to a specific district in a state
 */
export function getSettlementsByDistrict(
  stateName: string,
  districtName: string
): IndiaSettlement[] {
  const settlements = getSettlementsByState(stateName);
  if (!districtName || districtName === 'All Districts') return settlements;
  return settlements.filter(
    (s) => s.district.toLowerCase() === districtName.toLowerCase().trim()
  );
}

/**
 * Find settlement by unique ID
 */
export function findSettlementById(id: string): IndiaSettlement | undefined {
  return INDIA_SETTLEMENTS.find((s) => s.id === id);
}

/**
 * Backwards-compatible alias for finding by ID
 */
export function findCityById(id: string): IndiaSettlement | undefined {
  return findSettlementById(id);
}

/**
 * Search settlements across India by name, district, state, administrative body, or pincode
 */
export function searchIndiaSettlements(
  query: string,
  filterType?: SettlementType | 'All'
): IndiaSettlement[] {
  let list = INDIA_SETTLEMENTS;
  if (filterType && filterType !== 'All') {
    list = list.filter((s) => s.type === filterType);
  }

  if (!query || query.trim() === '') return list;
  const q = query.toLowerCase().trim();

  return list.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.district.toLowerCase().includes(q) ||
      c.state.toLowerCase().includes(q) ||
      c.administrativeBody.toLowerCase().includes(q) ||
      c.defaultNeighborhood.toLowerCase().includes(q) ||
      c.defaultPincode.includes(q) ||
      (c.talukOrBlock && c.talukOrBlock.toLowerCase().includes(q))
  );
}

/**
 * Backwards-compatible search for cities
 */
export function searchIndiaCities(query: string): IndiaSettlement[] {
  return searchIndiaSettlements(query, 'All');
}

/**
 * Checks if given geographic coordinates are strictly inside India boundaries
 */
export function isWithinIndia(lat: number, lng: number): boolean {
  if (typeof lat !== 'number' || typeof lng !== 'number' || isNaN(lat) || isNaN(lng)) {
    return false;
  }
  return lat >= 6.5 && lat <= 37.6 && lng >= 68.0 && lng <= 97.5;
}

/**
 * Clamps coordinates to the nearest valid Indian territory point
 */
export function clampToIndia(
  lat: number,
  lng: number
): { lat: number; lng: number; wasClamped: boolean } {
  if (isWithinIndia(lat, lng)) {
    return { lat, lng, wasClamped: false };
  }
  const clampedLat = Math.max(6.5, Math.min(37.6, lat));
  const clampedLng = Math.max(68.0, Math.min(97.5, lng));
  return { lat: clampedLat, lng: clampedLng, wasClamped: true };
}

/**
 * Find nearest Indian settlement from coordinates with optional type filter
 */
export function findNearestSettlement(
  lat: number,
  lng: number,
  typeFilter?: SettlementType
): IndiaSettlement {
  const pool = typeFilter
    ? INDIA_SETTLEMENTS.filter((s) => s.type === typeFilter)
    : INDIA_SETTLEMENTS;

  const validPool = pool.length > 0 ? pool : INDIA_SETTLEMENTS;
  let closest = validPool[0];
  let minDistance = Infinity;

  for (const item of validPool) {
    const dLat = item.lat - lat;
    const dLng = item.lng - lng;
    const distSq = dLat * dLat + dLng * dLng;
    if (distSq < minDistance) {
      minDistance = distSq;
      closest = item;
    }
  }

  return closest;
}

/**
 * Backwards-compatible nearest city finder
 */
export function findNearestCity(lat: number, lng: number): IndiaSettlement {
  return findNearestSettlement(lat, lng);
}

/**
 * Calculate Haversine distance in meters between two lat/lng coordinates
 */
export function calculateDistanceMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371e3; // metres
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c);
}

/**
 * Format currency in Indian Rupees (₹)
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Helper to get badges / styling metadata for settlement types
 */
export function getSettlementTypeStyle(type: SettlementType): {
  label: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  iconName: 'Building2' | 'Landmark' | 'Trees';
} {
  switch (type) {
    case 'City':
      return {
        label: 'City (Mahanagar / Nagar Nigam)',
        badgeBg: 'bg-blue-500/10',
        badgeBorder: 'border-blue-500/30',
        badgeText: 'text-blue-400',
        iconName: 'Building2',
      };
    case 'Town':
      return {
        label: 'Town (Nagar Palika / Council)',
        badgeBg: 'bg-amber-500/10',
        badgeBorder: 'border-amber-500/30',
        badgeText: 'text-amber-400',
        iconName: 'Landmark',
      };
    case 'Village':
      return {
        label: 'Village (Gram Panchayat / Rural)',
        badgeBg: 'bg-emerald-500/10',
        badgeBorder: 'border-emerald-500/30',
        badgeText: 'text-emerald-400',
        iconName: 'Trees',
      };
  }
}
