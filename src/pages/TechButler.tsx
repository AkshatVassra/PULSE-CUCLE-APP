import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Minus, Trash2, Clock, MapPin, Package, ChevronRight, Truck } from "lucide-react";
import { useState } from "react";

interface EWasteItem {
  id: string;
  type: string;
  icon: string;
  quantity: number;
}

const deviceTypes = [
  { type: "TV / Monitor", icon: "📺" },
  { type: "Laptop", icon: "💻" },
  { type: "Desktop PC", icon: "🖥️" },
  { type: "Cables & Wires", icon: "🔌" },
  { type: "Printer", icon: "🖨️" },
  { type: "Other Electronics", icon: "📱" },
];

const timeSlots = [
  { id: "1", time: "9:00 AM - 11:00 AM", label: "Morning" },
  { id: "2", time: "11:00 AM - 1:00 PM", label: "Late Morning" },
  { id: "3", time: "2:00 PM - 4:00 PM", label: "Afternoon" },
  { id: "4", time: "4:00 PM - 6:00 PM", label: "Evening" },
];

type Step = "inventory" | "schedule" | "tracking";

const TechButler = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("inventory");
  const [items, setItems] = useState<EWasteItem[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("Tomorrow");

  const addItem = (type: string, icon: string) => {
    const existing = items.find((i) => i.type === type);
    if (existing) {
      setItems(items.map((i) => (i.type === type ? { ...i, quantity: i.quantity + 1 } : i)));
    } else {
      setItems([...items, { id: Date.now().toString(), type, icon, quantity: 1 }]);
    }
  };

  const removeItem = (type: string) => {
    const existing = items.find((i) => i.type === type);
    if (existing && existing.quantity > 1) {
      setItems(items.map((i) => (i.type === type ? { ...i, quantity: i.quantity - 1 } : i)));
    } else {
      setItems(items.filter((i) => i.type !== type));
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 pb-24">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6 pt-2">
          <button
            onClick={() => (step === "inventory" ? navigate("/dashboard") : setStep(step === "tracking" ? "schedule" : "inventory"))}
            className="w-10 h-10 rounded-xl glass-sm flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold">Tech Butler</h1>
            <p className="text-xs text-muted-foreground">
              {step === "inventory" && "Define your e-waste"}
              {step === "schedule" && "Choose a pickup time"}
              {step === "tracking" && "Agent on the way"}
            </p>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-2 mb-6">
          {(["inventory", "schedule", "tracking"] as Step[]).map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={`h-1 flex-1 rounded-full transition-colors ${
                (["inventory", "schedule", "tracking"].indexOf(step) >= i) ? "bg-secondary" : "bg-muted"
              }`} />
            </div>
          ))}
        </div>

        {/* STEP 1: Inventory */}
        {step === "inventory" && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">What are you recycling?</h2>

            <div className="grid grid-cols-2 gap-3">
              {deviceTypes.map((d) => {
                const item = items.find((i) => i.type === d.type);
                return (
                  <div key={d.type} className="glass-sm p-4 relative">
                    <div className="text-2xl mb-2">{d.icon}</div>
                    <p className="text-sm font-medium mb-3">{d.type}</p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => removeItem(d.type)}
                        className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center hover:bg-muted/80"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-semibold w-6 text-center">{item?.quantity || 0}</span>
                      <button
                        onClick={() => addItem(d.type, d.icon)}
                        className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary */}
            {items.length > 0 && (
              <div className="glass p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Package className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">Inventory Summary</span>
                </div>
                {items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between py-1.5">
                    <span className="text-sm text-muted-foreground">
                      {item.icon} {item.type}
                    </span>
                    <span className="text-sm font-medium">×{item.quantity}</span>
                  </div>
                ))}
              </div>
            )}

            <Button
              variant="green"
              size="lg"
              className="w-full h-14 rounded-xl text-base"
              disabled={items.length === 0}
              onClick={() => setStep("schedule")}
            >
              Continue to Schedule
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}

        {/* STEP 2: Schedule */}
        {step === "schedule" && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Select Pickup Time</h2>

            {/* Date Selection */}
            <div className="flex gap-2">
              {["Today", "Tomorrow", "Sat, Apr 5"].map((d) => (
                <button
                  key={d}
                  onClick={() => setSelectedDate(d)}
                  className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
                    selectedDate === d ? "bg-primary text-primary-foreground glow-cyan" : "glass-sm"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            {/* Time Slots */}
            <div className="space-y-2">
              {timeSlots.map((slot) => (
                <button
                  key={slot.id}
                  onClick={() => setSelectedSlot(slot.id)}
                  className={`w-full p-4 rounded-xl text-left flex items-center justify-between transition-all ${
                    selectedSlot === slot.id ? "bg-secondary/10 border border-secondary/30 glow-green" : "glass-sm"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{slot.time}</p>
                      <p className="text-xs text-muted-foreground">{slot.label}</p>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selectedSlot === slot.id ? "border-secondary bg-secondary" : "border-muted-foreground/30"
                  }`}>
                    {selectedSlot === slot.id && <div className="w-2 h-2 rounded-full bg-secondary-foreground" />}
                  </div>
                </button>
              ))}
            </div>

            {/* Address */}
            <div className="glass-sm p-4">
              <div className="flex items-center gap-2 mb-1">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Pickup Address</span>
              </div>
              <p className="text-xs text-muted-foreground pl-6">Dubai Marina, Tower 5, Apt 2301</p>
            </div>

            <Button
              variant="green"
              size="lg"
              className="w-full h-14 rounded-xl text-base"
              disabled={!selectedSlot}
              onClick={() => setStep("tracking")}
            >
              Confirm Booking
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}

        {/* STEP 3: Tracking */}
        {step === "tracking" && (
          <div className="space-y-4">
            <div className="glass glow-green p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Truck className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="font-semibold">Agent Assigned</p>
                  <p className="text-xs text-muted-foreground">Ahmed K. — Pulse Agent #042</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-secondary text-sm">
                <Clock className="w-4 h-4" />
                <span>Arriving in ~18 minutes</span>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="glass overflow-hidden">
              <div className="aspect-[4/3] bg-card relative flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-b from-secondary/3 to-transparent" />
                <div className="text-center z-10">
                  <MapPin className="w-10 h-10 text-secondary/40 mx-auto mb-2" />
                  <p className="text-muted-foreground text-sm">Live map tracking</p>
                  <p className="text-muted-foreground/60 text-xs mt-1">Agent location updates in real time</p>
                </div>
                {/* Animated dot */}
                <div className="absolute top-1/3 left-1/2 w-4 h-4 rounded-full bg-secondary pulse-ring" />
              </div>
            </div>

            {/* Booking Summary */}
            <div className="glass-sm p-4 space-y-2">
              <p className="text-sm font-medium mb-2">Booking Details</p>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Date</span>
                <span>{selectedDate}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Time</span>
                <span>{timeSlots.find((s) => s.id === selectedSlot)?.time}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Items</span>
                <span>{items.reduce((acc, i) => acc + i.quantity, 0)} items</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TechButler;
