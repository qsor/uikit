let sdkPromise = null;

export function load2GisSdk(key) {
  if (!key) {
    return Promise.reject(new Error('VITE_2GIS_KEY is empty'));
  }

  if (window.mapgl) {
    return Promise.resolve(window.mapgl);
  }

  if (!sdkPromise) {
    sdkPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://mapgl.2gis.com/api/js/v1';
      script.async = true;
      script.onload = () => {
        if (window.mapgl) {
          resolve(window.mapgl);
        } else {
          reject(new Error('mapgl is not available'));
        }
      };
      script.onerror = () => reject(new Error('Failed to load 2GIS SDK'));
      document.head.appendChild(script);
    });
  }

  return sdkPromise;
}
