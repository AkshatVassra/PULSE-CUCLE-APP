import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Monitor, Truck, Trophy, Zap, Leaf, ArrowRight } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background p-4 pb-24 relative">
      {/* Background */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-primary/3 blur-[150px]" />

      <div className="relative z-10 max-w-lg mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pt-2">
          <div>
            <p className="text-muted-foreground text-sm">Welcome back</p>
            <h1 className="text-2xl font-bold">Pulse Cycle</h1>
          </div>
          <img 
            src="/favicon.png" 
            alt="Pulse Cycle Icon" 
            className="w-10 h-10 rounded-lg"
          />
        </div>

        {/* Impact Summary */}
        <div className="glass p-5 mb-6 glow-cyan">
          <div className="flex items-center gap-2 mb-3">
            <Leaf className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium text-muted-foreground">Your Impact</span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-gradient-cyan">12.4</p>
              <p className="text-xs text-muted-foreground">kg CO₂ saved</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gradient-green">8</p>
              <p className="text-xs text-muted-foreground">Devices recycled</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">340</p>
              <p className="text-xs text-muted-foreground">Nol Points</p>
            </div>
          </div>
        </div>

        {/* Service Cards */}
        <h2 className="text-lg font-semibold mb-4">Choose a Service</h2>

        <div className="flex flex-col gap-4">
          {/* Find Recycle Points */}
          <button
            onClick={() => navigate("/recycle-locator")}
            className="glass p-6 text-left hover:bg-card/80 transition-all duration-300 group glow-cyan"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                  <Monitor className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-1">Find Recycle Points</h3>
                <p className="text-sm text-muted-foreground">
                  Discover nearby e-waste recycling centers across Dubai. Get directions and recycling point details instantly.
                </p>
                <div className="flex items-center gap-2 mt-3 text-primary text-sm font-medium">
                  <Zap className="w-4 h-4" />
                  <span>Live Map • 8 Locations</span>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors mt-1" />
            </div>
          </button>

          {/* Tech Butler */}
          <button
            onClick={() => navigate("/tech-butler")}
            className="glass p-6 text-left hover:bg-card/80 transition-all duration-300 group glow-green"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center mb-4">
                  <Truck className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-lg font-semibold mb-1">Book a Tech Butler</h3>
                <p className="text-sm text-muted-foreground">
                  A certified Pulse Agent comes to you. Ideal for bulk items, TVs, and monitors.
                </p>
                <div className="flex items-center gap-2 mt-3 text-secondary text-sm font-medium">
                  <Truck className="w-4 h-4" />
                  <span>Doorstep • White-Glove</span>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-secondary transition-colors mt-1" />
            </div>
          </button>
        </div>

        {/* Quick Link */}
        <Button
          variant="glass"
          className="w-full mt-6 h-12 rounded-xl"
          onClick={() => navigate("/rewards")}
        >
          <Trophy className="w-4 h-4 mr-2 text-primary" />
          View Rewards & Leaderboard
          <ArrowRight className="w-4 h-4 ml-auto" />
        </Button>
      </div>
    </div>
  );
};

export default Dashboard;
