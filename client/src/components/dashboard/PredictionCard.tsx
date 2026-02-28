import { Card } from "@/components/ui/card";
import { usePrediction } from "@/hooks/use-prediction";
import { Activity, AlertTriangle, TrendingUp, Clock } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function PredictionCard() {
  const { data, isLoading } = usePrediction();

  if (isLoading) {
    return (
      <Card className="p-6 glass-panel animate-pulse h-full min-h-[300px]">
        <div className="h-6 bg-white/10 rounded w-1/2 mb-4"></div>
        <div className="h-32 bg-white/5 rounded w-full"></div>
      </Card>
    );
  }

  // Generate mock chart data spanning now to +4 hours for visualization
  // Real app would get an array of plot points from backend
  const chartData = data ? [
    { time: 'Now', value: data.currentGlucose },
    { time: '+1h', value: data.currentGlucose + (data.predictedGlucoseIn4Hours - data.currentGlucose) * 0.2 },
    { time: '+2h', value: data.currentGlucose + (data.predictedGlucoseIn4Hours - data.currentGlucose) * 0.5 },
    { time: '+3h', value: data.currentGlucose + (data.predictedGlucoseIn4Hours - data.currentGlucose) * 0.8 },
    { time: '+4h', value: data.predictedGlucoseIn4Hours },
  ] : [];

  return (
    <Card className="glass-panel overflow-hidden h-full flex flex-col">
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-accent/10 text-accent">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-display font-semibold">Glucose Forecast</h2>
              <p className="text-xs text-muted-foreground">4-Hour Prediction window</p>
            </div>
          </div>
          {data?.warning && (
            <div className="flex items-center gap-2 text-xs font-medium text-destructive bg-destructive/10 px-3 py-1.5 rounded-full border border-destructive/20">
              <AlertTriangle className="w-3.5 h-3.5" />
              {data.warning}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 rounded-xl bg-white/5 border border-white/5">
            <div className="text-xs text-muted-foreground mb-1">Current</div>
            <div className="text-2xl font-display font-bold flex items-baseline gap-1">
              {data?.currentGlucose.toFixed(1) || "--"} <span className="text-xs font-normal text-muted-foreground">mmol/L</span>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent pointer-events-none" />
            <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
              <Clock className="w-3 h-3" /> In 4 Hours
            </div>
            <div className="text-2xl font-display font-bold text-accent flex items-baseline gap-1">
              {data?.predictedGlucoseIn4Hours.toFixed(1) || "--"} <span className="text-xs font-normal text-accent/50">mmol/L</span>
            </div>
          </div>
        </div>

        <div className="flex-1 min-h-[120px] w-full -ml-4">
          {data ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}} dy={10} />
                <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                  itemStyle={{ color: 'hsl(var(--accent))' }}
                  formatter={(value: number) => [`${value.toFixed(1)} mmol/L`, 'Glucose']}
                />
                <Area type="monotone" dataKey="value" stroke="hsl(var(--accent))" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-sm text-muted-foreground">
              No data available
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
