import { geoMercator, geoPath } from 'd3-geo';
import { INDIA_STATES_GEO } from './indiaStatesGeo';

export const MAP_WIDTH = 600;
export const MAP_HEIGHT = 660;

export const indiaProjection = geoMercator().fitExtent(
  [
    [22, 18],
    [MAP_WIDTH - 22, MAP_HEIGHT - 22],
  ],
  INDIA_STATES_GEO
);

export const indiaGeoPath = geoPath(indiaProjection);

export function projectLonLat(lon: number, lat: number): { x: number; y: number } {
  const pt = indiaProjection([lon, lat]);
  if (!pt) return { x: 0, y: 0 };
  return {
    x: Math.round(pt[0] * 10) / 10,
    y: Math.round(pt[1] * 10) / 10,
  };
}

export const STATE_ABBR: Record<string, string> = {
  'Jammu and Kashmir': 'J&K',
  Ladakh: 'LA',
  'Himachal Pradesh': 'HP',
  Punjab: 'PB',
  Uttarakhand: 'UK',
  Haryana: 'HR',
  Delhi: 'DL',
  Chandigarh: 'CH',
  Rajasthan: 'RJ',
  'Uttar Pradesh': 'UP',
  Bihar: 'BR',
  Sikkim: 'SK',
  'Arunachal Pradesh': 'AR',
  Assam: 'AS',
  Meghalaya: 'ML',
  Nagaland: 'NL',
  Manipur: 'MN',
  Mizoram: 'MZ',
  Tripura: 'TR',
  'West Bengal': 'WB',
  Jharkhand: 'JH',
  Odisha: 'OD',
  Chhattisgarh: 'CG',
  'Madhya Pradesh': 'MP',
  Gujarat: 'GJ',
  Maharashtra: 'MH',
  'Dadra and Nagar Haveli and Daman and Diu': 'DN',
  Goa: 'GA',
  Telangana: 'TS',
  'Andhra Pradesh': 'AP',
  Karnataka: 'KA',
  Kerala: 'KL',
  'Tamil Nadu': 'TN',
  Puducherry: 'PY',
  Lakshadweep: 'LD',
  'Andaman and Nicobar Islands': 'AN',
};
