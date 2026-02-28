import { useState, useEffect } from "react";
import { useSettings, useUpdateSettings } from "@/hooks/use-settings";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Save, Settings as SettingsIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function Settings() {
  const { data: settings, isLoading } = useSettings();
  const { mutate: updateSettings, isPending } = useUpdateSettings();
  const { toast } = useToast();

  const [form, setForm] = useState({
    breadUnitSize: "10",
    carbRatio: "1",
    insulinSensitivityFactor: "2",
    targetGlucose: "5.5"
  });

  useEffect(() => {
    if (settings) {
      setForm({
        breadUnitSize: settings.breadUnitSize.toString(),
        carbRatio: settings.carbRatio.toString(),
        insulinSensitivityFactor: settings.insulinSensitivityFactor.toString(),
        targetGlucose: settings.targetGlucose.toString(),
      });
    }
  }, [settings]);

  const handleSave = () => {
    const payload = {
      breadUnitSize: parseFloat(form.breadUnitSize),
      carbRatio: parseFloat(form.carbRatio),
      insulinSensitivityFactor: parseFloat(form.insulinSensitivityFactor),
      targetGlucose: parseFloat(form.targetGlucose),
    };

    updateSettings(payload, {
      onSuccess: () => {
        toast({ title: "Settings Saved", description: "Your calculation variables have been updated." });
      }
    });
  };

  if (isLoading) {
    return <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="space-y-8 max-w-2xl">
      <header>
        <h1 className="text-3xl font-display font-bold tracking-tight">Calculations Settings</h1>
        <p className="text-muted-foreground mt-1">Configure your personal ratios for accurate dosing calculations.</p>
      </header>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="glass-panel p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-8 pb-6 border-b border-white/5">
            <div className="p-3 rounded-xl bg-white/5 text-muted-foreground border border-white/10">
              <SettingsIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Insulin Variables</h2>
              <p className="text-sm text-muted-foreground">Consult your doctor before changing these values.</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-muted-foreground">Bread Unit Size (g)</Label>
                <Input 
                  type="number" step="0.1"
                  value={form.breadUnitSize}
                  onChange={(e) => setForm({...form, breadUnitSize: e.target.value})}
                  className="bg-black/20 border-white/10 h-12 text-lg"
                />
                <p className="text-xs text-muted-foreground">Grams of carbohydrates per 1 BU.</p>
              </div>

              <div className="space-y-2">
                <Label className="text-muted-foreground">Carb Ratio (U/BU)</Label>
                <Input 
                  type="number" step="0.1"
                  value={form.carbRatio}
                  onChange={(e) => setForm({...form, carbRatio: e.target.value})}
                  className="bg-black/20 border-white/10 h-12 text-lg"
                />
                <p className="text-xs text-muted-foreground">Units of insulin per 1 Bread Unit.</p>
              </div>

              <div className="space-y-2">
                <Label className="text-muted-foreground">Sensitivity Factor</Label>
                <Input 
                  type="number" step="0.1"
                  value={form.insulinSensitivityFactor}
                  onChange={(e) => setForm({...form, insulinSensitivityFactor: e.target.value})}
                  className="bg-black/20 border-white/10 h-12 text-lg"
                />
                <p className="text-xs text-muted-foreground">Drop in mmol/L per 1 unit of insulin.</p>
              </div>

              <div className="space-y-2">
                <Label className="text-muted-foreground">Target Glucose (mmol/L)</Label>
                <Input 
                  type="number" step="0.1"
                  value={form.targetGlucose}
                  onChange={(e) => setForm({...form, targetGlucose: e.target.value})}
                  className="bg-black/20 border-white/10 h-12 text-lg"
                />
                <p className="text-xs text-muted-foreground">Your ideal blood glucose level.</p>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                onClick={handleSave}
                disabled={isPending}
                className="px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-[0_0_15px_rgba(0,255,255,0.2)] hover:shadow-[0_0_25px_rgba(0,255,255,0.4)] transition-all flex items-center gap-2"
              >
                {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                Save Settings
              </button>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
