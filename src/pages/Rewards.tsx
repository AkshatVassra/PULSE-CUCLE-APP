import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CreditCard, Trophy, Leaf, Flame, Medal, TrendingUp } from "lucide-react";

const leaderboard = [
  { rank: 1, name: "Sara Al-M.", score: 2450 },
  { rank: 2, name: "Khalid R.", score: 2180 },
  { rank: 3, name: "Priya S.", score: 1920 },
  { rank: 4, name: "You", score: 1640, isUser: true },
  { rank: 5, name: "Omar K.", score: 1520 },
];

const impactMetrics = [
  { label: "Carbon Offset", value: "12.4 kg", icon: Leaf, color: "text-secondary" },
  { label: "Gold Recovered", value: "0.8 g", icon: Flame, color: "text-primary" },
  { label: "Copper Recovered", value: "45 g", icon: Medal, color: "text-primary" },
  { label: "Devices Processed", value: "8", icon: TrendingUp, color: "text-secondary" },
];

const Rewards = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background p-4 pb-24">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6 pt-2">
          <button onClick={() => navigate("/dashboard")} className="w-10 h-10 rounded-xl glass-sm flex items-center justify-center">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-bold">Rewards & Impact</h1>
        </div>

        {/* Nol Card */}
        <div className="glass glow-cyan p-6 mb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-primary/5 blur-[80px]" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">Digital Nol Card</span>
              </div>
              <span className="text-xs glass-sm px-2 py-1 rounded-full text-secondary">Active</span>
            </div>
            <div className="mb-4">
              <p className="text-4xl font-bold text-gradient-cyan">340</p>
              <p className="text-sm text-muted-foreground">Nol Points Balance</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground font-mono">•••• •••• •••• 7842</p>
              <p className="text-xs text-muted-foreground">Valid thru 12/27</p>
            </div>
          </div>
        </div>

        {/* ESG Impact */}
        <h2 className="text-lg font-semibold mb-3">Your ESG Impact</h2>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {impactMetrics.map((metric) => (
            <div key={metric.label} className="glass-sm p-4">
              <metric.icon className={`w-5 h-5 ${metric.color} mb-2`} />
              <p className="text-lg font-bold">{metric.value}</p>
              <p className="text-xs text-muted-foreground">{metric.label}</p>
            </div>
          ))}
        </div>

        {/* Leaderboard */}
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-primary" />
          Community Leaderboard
        </h2>
        <div className="glass overflow-hidden">
          {leaderboard.map((user, i) => (
            <div
              key={user.rank}
              className={`flex items-center justify-between px-5 py-4 ${
                i !== leaderboard.length - 1 ? "border-b border-border/30" : ""
              } ${user.isUser ? "bg-primary/5" : ""}`}
            >
              <div className="flex items-center gap-3">
                <span className="text-lg w-8">#{user.rank}</span>
                <div>
                  <p className={`text-sm font-medium ${user.isUser ? "text-primary" : ""}`}>{user.name}</p>
                  <p className="text-xs text-muted-foreground">ESG Score</p>
                </div>
              </div>
              <p className={`text-sm font-bold ${user.isUser ? "text-gradient-cyan" : ""}`}>{user.score.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Rewards;
