import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useState, useEffect } from "react";

export function useGeolocation() {
  const [coords, setCoords] = useState<{ lat: string; lon: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: position.coords.latitude.toString(),
          lon: position.coords.longitude.toString(),
        });
      },
      (err) => {
        setError(err.message);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  }, []);

  return { coords, error };
}

export function useWeather(lat?: string, lon?: string) {
  return useQuery({
    queryKey: [api.weather.get.path, lat, lon],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (lat) params.append("lat", lat);
      if (lon) params.append("lon", lon);
      
      const url = `${api.weather.get.path}?${params.toString()}`;
      const res = await fetch(url, { credentials: "include" });
      
      if (!res.ok) throw new Error("Failed to fetch weather data");
      return api.weather.get.responses[200].parse(await res.json());
    },
    enabled: !!lat && !!lon,
  });
}
