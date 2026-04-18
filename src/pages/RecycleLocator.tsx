import { useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Leaf } from "lucide-react";
import { RecycleMap } from "@/components/recycle/RecycleMap";
import { useState } from "react";

const RecycleLocator = () => {
  const navigate = useNavigate();
  const [selectedLocation, setSelectedLocation] = useState<any>(null);

  return (
    <div className="min-h-screen bg-background p-4 pb-24">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6 pt-2">
          <button 
            onClick={() => navigate("/dashboard")} 
            className="w-10 h-10 rounded-xl glass-sm flex items-center justify-center hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold">Find Recycle Points</h1>
            <p className="text-sm text-muted-foreground">Locate nearest e-waste recycling centers in Dubai</p>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="glass p-4 rounded-lg">
            <Leaf className="w-5 h-5 text-secondary mb-2" />
            <p className="text-xs text-muted-foreground">Eco-Friendly</p>
            <p className="text-sm font-semibold">8 Locations</p>
          </div>
          <div className="glass p-4 rounded-lg">
            <MapPin className="w-5 h-5 text-primary mb-2" />
            <p className="text-xs text-muted-foreground">Coverage</p>
            <p className="text-sm font-semibold">All Dubai</p>
          </div>
        </div>

        {/* Map Component */}
        <div className="space-y-4">
          <div className="relative">
            <RecycleMap onLocationSelect={setSelectedLocation} />
          </div>

          {/* How It Works */}
          <div className="glass p-5 rounded-lg space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold">1</div>
              How It Works
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center text-xs font-bold flex-shrink-0">1</div>
                <div>
                  <p className="font-medium">Find a Location</p>
                  <p className="text-xs text-muted-foreground">Click on any marker to see details and opening hours</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center text-xs font-bold flex-shrink-0">2</div>
                <div>
                  <p className="font-medium">Get Directions</p>
                  <p className="text-xs text-muted-foreground">Click "Get Directions" to navigate using Google Maps</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center text-xs font-bold flex-shrink-0">3</div>
                <div>
                  <p className="font-medium">Recycle Your E-Waste</p>
                  <p className="text-xs text-muted-foreground">Drop off your devices and earn Nol Points</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center text-xs font-bold flex-shrink-0">4</div>
                <div>
                  <p className="font-medium">Earn Rewards</p>
                  <p className="text-xs text-muted-foreground">Get digital proof and rewards for your contribution</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="glass p-5 rounded-lg space-y-3">
            <h3 className="font-semibold">Tips for Recycling</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>Back up your data before dropping off any device</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>Remove all personal items and SIM cards</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>Bring original packaging if available</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>Ask about bulk drop-off discounts</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecycleLocator;
