import { TWO_GIS_KEY } from '@/shared/config/env.js';

export async function fetchPlace(query, signal) {
  if (!TWO_GIS_KEY) {
    throw new Error('VITE_2GIS_KEY is empty');
  }

  const params = new URLSearchParams({
    key: TWO_GIS_KEY,
    q: query,
    fields: 'items.point,items.geometry.centroid',
  });

  const response = await fetch(
    `https://catalog.api.2gis.ru/3.0/items/geocode?${params.toString()}`,
    { signal }
  );

  const data = await response.json();

  if (!response.ok || data?.meta?.code !== 200) {
    console.error('2GIS raw response:', data);
    throw new Error(
      `2GIS API: ${data?.meta?.code ?? response.status} ${data?.meta?.message ?? ''}`.trim()
    );
  }

  const first = data?.result?.items?.[0];

  if (!first) {
    console.error('2GIS raw response:', data);
    throw new Error('2GIS: no results');
  }

  let lat = Number(first.point?.lat);
  let lon = Number(first.point?.lon);

  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    const match = String(first.geometry?.centroid ?? '').match(
      /POINT\(([^ ]+) ([^ ]+)\)/
    );
    if (match) {
      lon = Number(match[1]);
      lat = Number(match[2]);
    }
  }

  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    throw new Error('2GIS: coordinates not found');
  }

  return {
    title: first.full_name ?? first.name ?? first.address_name ?? query,
    lat,
    lon,
  };
}
