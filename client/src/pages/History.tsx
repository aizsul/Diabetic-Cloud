import { useMeals } from "@/hooks/use-meals";
import { useGlucoseLogs } from "@/hooks/use-glucose";
import { Card } from "@/components/ui/card";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { Utensils, Droplet, Clock } from "lucide-react";

export default function History() {
  const { data: meals, isLoading: mealsLoading } = useMeals();
  const { data: glucose, isLoading: glucoseLoading } = useGlucoseLogs();

  const isLoading = mealsLoading || glucoseLoading;

  // Combine and sort by timestamp
  const allLogs = [
    ...(meals?.map(m => ({ ...m, type: 'meal' as const })) || []),
    ...(glucose?.map(g => ({ ...g, type: 'glucose' as const })) || [])
  ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-display font-bold tracking-tight">History Logs</h1>
        <p className="text-muted-foreground mt-1">Review your past meals and glucose readings.</p>
      </header>

      <Card className="glass-panel p-1 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-black/20">
              <tr>
                <th className="px-6 py-4 font-medium rounded-tl-xl">Type & Time</th>
                <th className="px-6 py-4 font-medium">Details</th>
                <th className="px-6 py-4 font-medium text-right rounded-tr-xl">Values</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center text-muted-foreground">
                    <div className="animate-pulse flex space-x-4 justify-center">
                      <div className="h-4 bg-white/10 rounded w-1/4"></div>
                    </div>
                  </td>
                </tr>
              ) : allLogs.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center text-muted-foreground">
                    No logs found. Add some entries from the dashboard.
                  </td>
                </tr>
              ) : (
                allLogs.map((log, i) => (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={`${log.type}-${log.id}`} 
                    className="border-b border-border/50 last:border-0 hover:bg-white/5 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${log.type === 'meal' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'}`}>
                          {log.type === 'meal' ? <Utensils className="w-4 h-4" /> : <Droplet className="w-4 h-4" />}
                        </div>
                        <div>
                          <div className="font-medium capitalize">{log.type}</div>
                          <div className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {format(new Date(log.timestamp), 'MMM d, h:mm a')}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {log.type === 'meal' ? (
                        <span className="font-medium text-foreground">{log.foodName}</span>
                      ) : (
                        <span className="text-muted-foreground">Manual Check</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {log.type === 'meal' ? (
                        <div className="flex flex-col items-end">
                          <span className="font-bold text-primary">{log.insulinDose} U</span>
                          <span className="text-xs text-muted-foreground">{log.carbs}g Carbs ({log.breadUnits} BU)</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-end">
                          <span className="font-bold text-accent">{log.glucoseLevel} mmol/L</span>
                        </div>
                      )}
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
