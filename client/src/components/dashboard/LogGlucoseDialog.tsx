import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCreateGlucoseLog } from "@/hooks/use-glucose";
import { Loader2, Droplet, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function LogGlucoseDialog({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [level, setLevel] = useState("");
  const { mutate: logGlucose, isPending } = useCreateGlucoseLog();
  const { toast } = useToast();

  const handleSave = () => {
    const val = parseFloat(level);
    if (!val || val <= 0) {
      toast({ title: "Invalid Input", description: "Enter a valid glucose level.", variant: "destructive" });
      return;
    }

    logGlucose({ glucoseLevel: val }, {
      onSuccess: () => {
        toast({ title: "Success", description: "Glucose log saved." });
        setLevel("");
        setOpen(false);
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="glass-panel border-primary/20 sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-display">
            <Droplet className="w-5 h-5 text-primary" />
            Log Glucose
          </DialogTitle>
        </DialogHeader>
        
        <div className="py-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="level" className="text-muted-foreground">Glucose Level (mmol/L)</Label>
            <Input 
              id="level" 
              type="number" 
              step="0.1"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="text-2xl h-14 bg-black/20 border-white/10 focus-visible:ring-primary/50"
              placeholder="e.g. 5.5"
              autoFocus
            />
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={isPending || !level}
          className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-[0_0_15px_rgba(0,255,255,0.2)] hover:shadow-[0_0_25px_rgba(0,255,255,0.4)] disabled:opacity-50 transition-all flex items-center justify-center gap-2"
        >
          {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5" />}
          Save Entry
        </button>
      </DialogContent>
    </Dialog>
  );
}
