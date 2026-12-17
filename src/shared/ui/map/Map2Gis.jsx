import { memo, useEffect, useRef } from 'react';
import { load2GisSdk } from '@/shared/lib/load2GisSdk.js';
import { TWO_GIS_KEY } from '@/shared/config/env.js';

export const Map2Gis = memo(function Map2Gis({ lat, lon }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const mapglRef = useRef(null);
  const markerRef = useRef(null);
  const coordsRef = useRef([lon, lat]);

  useEffect(() => {
    coordsRef.current = [lon, lat];

    if (!mapRef.current || !mapglRef.current) {
      return;
    }

    mapRef.current.setCenter(coordsRef.current);

    markerRef.current?.destroy?.();
    markerRef.current = new mapglRef.current.Marker(mapRef.current, {
      coordinates: coordsRef.current,
    });
  }, [lat, lon]);

  useEffect(() => {
    let cancelled = false;

    load2GisSdk(TWO_GIS_KEY)
      .then((mapgl) => {
        if (cancelled || !containerRef.current) {
          return;
        }

        mapglRef.current = mapgl;

        mapRef.current = new mapgl.Map(containerRef.current, {
          key: TWO_GIS_KEY,
          center: coordsRef.current,
          zoom: 14,
        });

        markerRef.current = new mapgl.Marker(mapRef.current, {
          coordinates: coordsRef.current,
        });
      })
      .catch((error) => {
        console.error(error);
      });

    return () => {
      cancelled = true;

      markerRef.current?.destroy?.();
      mapRef.current?.destroy?.();

      mapRef.current = null;
      markerRef.current = null;
      mapglRef.current = null;
    };
  }, []);

  return <div ref={containerRef} className="map" />;
});