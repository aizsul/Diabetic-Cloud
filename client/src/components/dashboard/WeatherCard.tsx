import { Card } from "@/components/ui/card";
import { useGeolocation, useWeather } from "@/hooks/use-weather";
import { Cloud, MapPin, Thermometer, ShieldCheck, ShieldAlert, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export function WeatherCard() {
  const { coords, error: geoError } = useGeolocation();
  const { data: weather, isLoading } = useWeather(coords?.lat, coords?.lon);

  return (
    <Card className="glass-panel overflow-hidden relative">
      <div className="absolute top-0 right-0 p-16 opacity-5 pointer-events-none">
        <Cloud className="w-32 h-32" />
      </div>
      
      <div className="p-6 relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400">
            <Thermometer className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-display font-semibold">Environment Safety</h2>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <MapPin className="w-3 h-3" /> {weather?.location || "Locating..."}
            </p>
          </div>
        </div>

        {geoError ? (
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-sm text-muted-foreground text-center">
            {geoError}
          </div>
        ) : isLoading || !weather ? (
          <div className="flex flex-col items-center justify-center p-6 space-y-3">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
            <p className="text-xs text-muted-foreground">Checking local conditions...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-end gap-2">
              <span className="text-4xl font-display font-bold tracking-tighter">
                {weather.temperature.toFixed(0)}°
              </span>
              <span className="text-lg text-muted-foreground mb-1 capitalize">
                {weather.condition}
              </span>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-xl border flex items-start gap-3 ${
                weather.isSafe 
                  ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" 
                  : "bg-destructive/10 border-destructive/20 text-destructive"
              }`}
            >
              <div className="mt-0.5">
                {weather.isSafe ? <ShieldCheck className="w-5 h-5" /> : <ShieldAlert className="w-5 h-5" />}
              </div>
              <div className="text-sm font-medium leading-relaxed">
                {weather.message}
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </Card>
  );
}
