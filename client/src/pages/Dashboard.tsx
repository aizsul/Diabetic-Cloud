import { motion } from "framer-motion";
import { CalculatorCard } from "@/components/dashboard/CalculatorCard";
import { PredictionCard } from "@/components/dashboard/PredictionCard";
import { WeatherCard } from "@/components/dashboard/WeatherCard";
import { LogGlucoseDialog } from "@/components/dashboard/LogGlucoseDialog";
import { Droplet, Calendar as CalIcon } from "lucide-react";
import { format } from "date-fns";

export default function Dashboard() {
  const today = format(new Date(), "EEEE, MMMM do");

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-2 text-primary font-medium mb-1">
            <CalIcon className="w-4 h-4" /> {today}
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight">Overview</h1>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
          <LogGlucoseDialog>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 hover:shadow-[0_0_15px_rgba(180,0,255,0.2)] transition-all font-medium">
              <Droplet className="w-4 h-4" /> Quick Log Glucose
            </button>
          </LogGlucoseDialog>
        </motion.div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.2 }}
          className="lg:col-span-1"
        >
          <CalculatorCard />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 flex flex-col gap-6"
        >
          <div className="flex-1">
            <PredictionCard />
          </div>
          <div className="h-48">
            <WeatherCard />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
