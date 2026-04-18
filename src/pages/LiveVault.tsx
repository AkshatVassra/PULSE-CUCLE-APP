import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Camera, Shield, Zap, Clock, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";
import { CameraFeed } from "@/components/camera/CameraFeed";

const LiveVault = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<"idle" | "scanning" | "destroying" | "complete">("idle");

  useEffect(() => {
    if (stage === "scanning" || stage === "destroying") {
      const interval = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            clearInterval(interval);
            setStage("complete");
            return 100;
          }
          return p + 2;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [stage]);

  return (
    <div className="min-h-screen bg-background p-4 pb-24">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6 pt-2">
          <button onClick={() => navigate("/dashboard")} className="w-10 h-10 rounded-xl glass-sm flex items-center justify-center">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold">Live Vault</h1>
            <p className="text-xs text-muted-foreground">Pulse Vault Kiosk — Mall of the Emirates</p>
          </div>
        </div>

        {/* Camera Feed */}
        <div className="glass glow-cyan overflow-hidden mb-6">
          <div className="aspect-video bg-card relative">
            <CameraFeed 
              isActive={stage === "idle"} 
              onError={(error) => console.error("[v0] Camera error:", error)}
            />
            {stage === "idle" && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center z-10 bg-black/40 p-4 rounded-lg">
                  <p className="text-white text-sm font-medium">Place your device in the vault</p>
                </div>
              </div>
            )}
            {(stage === "scanning" || stage === "destroying") && (
              <>
                <div className="absolute inset-0 bg-black/60 z-10 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full border-2 border-primary pulse-ring flex items-center justify-center mx-auto mb-3">
                      <Zap className="w-8 h-8 text-primary animate-pulse" />
                    </div>
                    <p className="text-primary font-semibold text-sm">
                      {stage === "scanning" ? "Scanning device..." : "Destroying data..."}
                    </p>
                  </div>
                </div>
                {/* Scan lines effect */}
                <div className="absolute inset-0 overflow-hidden z-20">
                  <div className="absolute w-full h-0.5 bg-primary/40 animate-pulse" style={{ top: `${progress}%` }} />
                </div>
              </>
            )}
            {stage === "complete" && (
              <div className="absolute inset-0 bg-black/60 z-10 flex items-center justify-center">
                <div className="text-center">
                  <CheckCircle2 className="w-16 h-16 text-secondary mx-auto mb-3" />
                  <p className="text-secondary font-semibold">Data Destroyed</p>
                  <p className="text-xs text-muted-foreground mt-1">NIST 800-88 Compliant</p>
                </div>
              </div>
            )}
          </div>

          {/* Progress bar */}
          {stage !== "idle" && (
            <div className="px-5 py-4">
              <div className="flex justify-between text-xs text-muted-foreground mb-2">
                <span>{stage === "complete" ? "Complete" : "Processing..."}</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="glass-sm p-4">
            <Shield className="w-5 h-5 text-primary mb-2" />
            <p className="text-xs text-muted-foreground">Security Level</p>
            <p className="text-sm font-semibold">NIST 800-88</p>
          </div>
          <div className="glass-sm p-4">
            <Clock className="w-5 h-5 text-secondary mb-2" />
            <p className="text-xs text-muted-foreground">Est. Time</p>
            <p className="text-sm font-semibold">~5 minutes</p>
          </div>
        </div>

        {/* Start Button */}
        {stage === "idle" && (
          <Button
            variant="cyan"
            size="lg"
            className="w-full h-14 rounded-xl text-base"
            onClick={() => { setStage("scanning"); setProgress(0); }}
          >
            <Zap className="w-5 h-5 mr-2" />
            Start Data Destruction
          </Button>
        )}
        {stage === "complete" && (
          <Button
            variant="green"
            size="lg"
            className="w-full h-14 rounded-xl text-base"
            onClick={() => navigate("/rewards")}
          >
            <CheckCircle2 className="w-5 h-5 mr-2" />
            View Rewards Earned
          </Button>
        )}
      </div>
    </div>
  );
};

export default LiveVault;
