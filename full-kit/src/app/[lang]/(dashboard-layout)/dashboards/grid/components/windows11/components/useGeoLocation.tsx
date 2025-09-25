import { useState, useEffect } from 'react';

function useGeoLocation() {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);

  const refresh = () => {
    setLocation(null);
    setError(null);
  };

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser.');
      return;
    }

    function handleSuccess(position) {
      const { latitude, longitude } = position.coords;
      setLocation({ latitude, longitude });
    }

    function handleError(error) {
      setError(error.message);
    }

    navigator.geolocation.watchPosition(handleSuccess, handleError);

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  return { location, error, refresh };
}