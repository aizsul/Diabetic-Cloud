import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSettings } from "@/hooks/use-settings";
import { useCreateMeal } from "@/hooks/use-meals";
import { Loader2, Calculator, Save, Syringe, Utensils } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export function CalculatorCard() {
  const { data: settings, isLoading: settingsLoading } = useSettings();
  const { mutate: createMeal, isPending } = useCreateMeal();
  const { toast } = useToast();

  const [foodName, setFoodName] = useState("");
  const [carbs, setCarbs] = useState<string>("");
  const [currentGlucose, setCurrentGlucose] = useState<string>("");

  if (settingsLoading) {
    return (
      <Card className="p-6 glass-panel animate-pulse h-[400px]">
        <div className="h-6 bg-white/10 rounded w-1/3 mb-6"></div>
        <div className="space-y-4">
          <div className="h-10 bg-white/5 rounded w-full"></div>
          <div className="h-10 bg-white/5 rounded w-full"></div>
        </div>
      </Card>
    );
  }

  if (!settings) {
    return (
      <Card className="p-6 glass-panel flex flex-col items-center justify-center text-center h-full min-h-[300px] border-primary/20">
        <Calculator className="w-12 h-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">Settings Required</h3>
        <p className="text-sm text-muted-foreground max-w-[250px]">
          Please configure your insulin ratios in the settings page to use the calculator.
        </p>
      </Card>
    );
  }

  const numCarbs = parseFloat(carbs) || 0;
  const numGlucose = parseFloat(currentGlucose) || settings.targetGlucose;

  const breadUnits = numCarbs / settings.breadUnitSize;
  const correctionDose = (numGlucose - settings.targetGlucose) / settings.insulinSensitivityFactor;
  const mealDose = breadUnits * settings.carbRatio;
  
  const totalInsulin = Math.max(0, mealDose + correctionDose); // Prevent negative doses

  const handleSave = () => {
    if (!foodName || !carbs) {
      toast({
        title: "Missing Fields",
        description: "Please enter food name and carbs.",
        variant: "destructive",
      });
      return;
    }

    createMeal({
      foodName,
      carbs: numCarbs,
      breadUnits: Number(breadUnits.toFixed(2)),
      insulinDose: Number(totalInsulin.toFixed(1)),
    }, {
      onSuccess: () => {
        toast({ title: "Meal Logged", description: "Your calculation was saved to history." });
        setFoodName("");
        setCarbs("");
      }
    });
  };

  return (
    <Card className="glass-panel overflow-hidden relative group">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      <div className="p-6 relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
            <Utensils className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-display font-semibold">Meal Calculator</h2>
            <p className="text-xs text-muted-foreground">Calculate BU and Insulin</p>
          </div>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="food" className="text-muted-foreground">Food Description</Label>
            <Input 
              id="food"
              placeholder="e.g. Pasta and Apple" 
              value={foodName}
              onChange={(e) => setFoodName(e.target.value)}
              className="bg-black/20 border-white/10 focus-visible:ring-primary/50"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="carbs" className="text-muted-foreground">Carbs (g)</Label>
              <Input 
                id="carbs"
                type="number"
                placeholder="0" 
                value={carbs}
                onChange={(e) => setCarbs(e.target.value)}
                className="bg-black/20 border-white/10 focus-visible:ring-primary/50 text-lg font-medium"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="glucose" className="text-muted-foreground">Current Glucose (optional)</Label>
              <Input 
                id="glucose"
                type="number"
                placeholder={`${settings.targetGlucose}`}
                value={currentGlucose}
                onChange={(e) => setCurrentGlucose(e.target.value)}
                className="bg-black/20 border-white/10 focus-visible:ring-primary/50 text-lg font-medium"
              />
            </div>
          </div>

          <motion.div 
            className="mt-6 p-5 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 flex flex-col gap-4"
            animate={{ scale: totalInsulin > 0 ? 1 : 0.98, opacity: totalInsulin > 0 ? 1 : 0.7 }}
          >
            <div className="flex justify-between items-end">
              <div className="text-sm text-muted-foreground font-medium">Bread Units (BU)</div>
              <div className="text-xl font-display font-semibold text-foreground">
                {breadUnits.toFixed(1)} <span className="text-sm text-muted-foreground">BU</span>
              </div>
            </div>
            
            <div className="h-px w-full bg-primary/10" />
            
            <div className="flex justify-between items-end">
              <div className="flex items-center gap-2 text-sm text-primary font-medium">
                <Syringe className="w-4 h-4" /> Recommended Dose
              </div>
              <div className="text-3xl font-display font-bold text-primary glow-text">
                {totalInsulin.toFixed(1)} <span className="text-lg text-primary/70">U</span>
              </div>
            </div>
          </motion.div>

          <button
            onClick={handleSave}
            disabled={isPending || numCarbs <= 0}
            className="w-full py-3.5 px-4 rounded-xl bg-primary text-primary-foreground font-semibold shadow-[0_0_20px_rgba(0,255,255,0.2)] hover:shadow-[0_0_30px_rgba(0,255,255,0.4)] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none transition-all duration-300 flex items-center justify-center gap-2 mt-4"
          >
            {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            Log Meal & Dose
          </button>
        </div>
      </div>
    </Card>
  );
}
