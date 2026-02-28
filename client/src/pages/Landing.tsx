import { motion } from "framer-motion";
import { Activity, Shield, LineChart, ChevronRight } from "lucide-react";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row overflow-hidden">
      {/* Left Panel: Branding & Hero */}
      <div className="flex-1 flex flex-col justify-between p-8 md:p-16 lg:p-24 relative z-10 border-b md:border-b-0 md:border-r border-border/50 bg-black/20 backdrop-blur-sm">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
        
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary border border-primary/20 shadow-[0_0_20px_rgba(0,255,255,0.2)]">
            <Activity className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold font-display tracking-tight text-white">Gluco<span className="text-primary glow-text">Sync</span></h1>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="my-16 max-w-xl"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-[1.1] tracking-tight mb-6">
            Intelligent <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Diabetes</span> <br />
            Management.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Advanced carb calculation, predictive glucose modeling, and environmental safety monitoring—all wrapped in a beautifully dark interface designed for clarity.
          </p>
        </motion.div>

        <div className="text-sm text-muted-foreground/60">
          © {new Date().getFullYear()} GlucoSync. Built securely with Replit Auth.
        </div>
      </div>

      {/* Right Panel: Auth & Features */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 md:p-16 lg:p-24 relative z-10">
        <div className="w-full max-w-md space-y-12">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-3xl glass-panel border-primary/20 text-center relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <h3 className="text-2xl font-display font-semibold mb-2">Welcome Back</h3>
            <p className="text-muted-foreground mb-8">Securely log in to access your dashboard and personalized predictions.</p>
            
            <button
              onClick={handleLogin}
              className="w-full group/btn relative py-4 px-6 rounded-xl bg-primary text-primary-foreground font-bold text-lg shadow-[0_0_20px_rgba(0,255,255,0.15)] hover:shadow-[0_0_40px_rgba(0,255,255,0.3)] transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite]" />
              <div className="flex items-center justify-center gap-2 relative z-10">
                Continue with Replit <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </div>
            </button>
          </motion.div>

          <div className="grid grid-cols-1 gap-4">
            {[
              { icon: Activity, title: "Smart Calculations", desc: "Automated BU and Insulin dosing based on your unique ratios." },
              { icon: LineChart, title: "Predictive Analytics", desc: "4-hour glucose forecasting to stay ahead of the curve." },
              { icon: Shield, title: "Environmental Safety", desc: "Real-time weather checks to ensure insulin integrity." },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors"
              >
                <div className="p-2 rounded-lg bg-white/5 text-primary border border-white/10">
                  <feature.icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
