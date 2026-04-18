import { useEffect, useRef, useState } from "react";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

// Recycle point data for Dubai
const RECYCLE_POINTS = [
  {
    id: 1,
    name: "Mall of the Emirates",
    location: "Al Baraka",
    lat: 25.1851,
    lng: 55.2709,
    category: "Shopping Mall",
    phone: "+971 4 409 9000",
    hours: "10:00 AM - 10:00 PM",
    types: ["Electronics", "Plastic", "Paper"],
    distance: "3.2 km"
  },
  {
    id: 2,
    name: "Dubai Marina Mall",
    location: "Dubai Marina",
    lat: 25.0867,
    lng: 55.1400,
    category: "Shopping Mall",
    phone: "+971 4 362 7454",
    hours: "10:00 AM - 10:00 PM",
    types: ["Electronics", "Metal", "Plastic"],
    distance: "5.1 km"
  },
  {
    id: 3,
    name: "Ibn Battuta Mall",
    location: "Jebel Ali",
    lat: 25.0832,
    lng: 55.0832,
    category: "Shopping Mall",
    phone: "+971 4 362 1900",
    hours: "10:00 AM - 10:00 PM",
    types: ["Electronics", "Plastic", "Glass"],
    distance: "7.3 km"
  },
  {
    id: 4,
    name: "The Dubai Mall",
    location: "Downtown Dubai",
    lat: 25.1957,
    lng: 55.2732,
    category: "Shopping Mall",
    phone: "+971 4 362 7454",
    hours: "10:00 AM - 12:00 AM",
    types: ["Electronics", "Paper", "Plastic"],
    distance: "2.1 km"
  },
  {
    id: 5,
    name: "Emirates Green Center",
    location: "Al Safa",
    lat: 25.1547,
    lng: 55.2155,
    category: "Recycling Center",
    phone: "+971 4 344 2228",
    hours: "8:00 AM - 6:00 PM",
    types: ["All Materials", "Composting"],
    distance: "4.5 km"
  },
  {
    id: 6,
    name: "Dumpster Dudes Eco Point",
    location: "Business Bay",
    lat: 25.2048,
    lng: 55.2708,
    category: "Collection Point",
    phone: "+971 50 123 4567",
    hours: "24/7",
    types: ["Electronics", "Plastic", "Metal"],
    distance: "1.8 km"
  },
  {
    id: 7,
    name: "Green Cycle Dubai",
    location: "Jumeirah",
    lat: 25.2553,
    lng: 55.2722,
    category: "Recycling Center",
    phone: "+971 4 398 1234",
    hours: "9:00 AM - 5:00 PM",
    types: ["Electronics", "Organic Waste"],
    distance: "6.2 km"
  },
  {
    id: 8,
    name: "Carrefour Recycle Station",
    location: "Al Manara",
    lat: 25.2583,
    lng: 55.3069,
    category: "Supermarket",
    phone: "+971 4 391 0400",
    hours: "8:00 AM - 10:00 PM",
    types: ["Plastic", "Paper", "Metal"],
    distance: "8.1 km"
  }
];

interface RecycleMapProps {
  onLocationSelect?: (location: typeof RECYCLE_POINTS[0]) => void;
}

export const RecycleMap = ({ onLocationSelect }: RecycleMapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<any>(null);
  const [selectedPoint, setSelectedPoint] = useState<typeof RECYCLE_POINTS[0] | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  // Initialize map with OpenStreetMap
  useEffect(() => {
    if (!mapContainer.current) return;

    // Dynamically load Leaflet CSS and JS
    if (!window.L) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";
      document.head.appendChild(link);

      const script = document.createElement("script");
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
      script.onload = initMap;
      document.body.appendChild(script);
    } else {
      initMap();
    }

    function initMap() {
      const L = (window as any).L;
      
      // Create map centered on Dubai
      const mapInstance = L.map(mapContainer.current).setView([25.2048, 55.2708], 12);

      // Add OpenStreetMap tiles
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 19
      }).addTo(mapInstance);

      // Add recycle points to map
      RECYCLE_POINTS.forEach((point) => {
        const iconColor = 
          point.category === "Recycling Center" 
            ? "#10b981" 
            : point.category === "Shopping Mall" 
            ? "#06b6d4" 
            : "#f59e0b";

        // Create custom HTML icon
        const customIcon = L.divIcon({
          html: `
            <div class="flex items-center justify-center w-8 h-8 rounded-full bg-${iconColor === "#10b981" ? "green" : iconColor === "#06b6d4" ? "cyan" : "amber"}-500 border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform" style="background-color: ${iconColor}">
              <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" />
              </svg>
            </div>
          `,
          iconSize: [32, 32],
          className: "recycle-marker"
        });

        const marker = L.marker([point.lat, point.lng], { icon: customIcon }).addTo(mapInstance);

        marker.on("click", () => {
          setSelectedPoint(point);
          onLocationSelect?.(point);
        });

        marker.bindPopup(`
          <div style="font-size: 12px; min-width: 200px;">
            <strong>${point.name}</strong><br/>
            <small>${point.category}</small><br/>
            <small>📍 ${point.location}</small><br/>
            <small>📞 ${point.phone}</small><br/>
            <small>⏰ ${point.hours}</small>
          </div>
        `);
      });

      // Get user location
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            setUserLocation({ lat: latitude, lng: longitude });

            // Add user marker
            const userIcon = L.divIcon({
              html: `
                <div class="flex items-center justify-center w-8 h-8 rounded-full bg-primary border-2 border-white shadow-lg animate-pulse" style="background-color: #0ea5e9">
                  <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm0-2a6 6 0 100-12 6 6 0 000 12z" clip-rule="evenodd" />
                  </svg>
                </div>
              `,
              iconSize: [32, 32],
              className: "user-marker"
            });

            L.marker([latitude, longitude], { icon: userIcon })
              .addTo(mapInstance)
              .bindPopup("You are here");
          },
          () => {
            console.log("[v0] Geolocation not available, using Dubai center");
          }
        );
      }

      setMap(mapInstance);
    }

    return () => {
      if (map) {
        map.remove();
      }
    };
  }, []);

  return (
    <div className="space-y-4">
      {/* Map Container */}
      <div 
        ref={mapContainer} 
        className="w-full h-[500px] rounded-xl border border-border overflow-hidden glass"
        style={{ zIndex: 1 }}
      />

      {/* Selected Location Details */}
      {selectedPoint && (
        <div className="glass p-4 rounded-lg space-y-3 animate-fade-in">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold text-lg">{selectedPoint.name}</h3>
              <p className="text-sm text-muted-foreground">{selectedPoint.location}</p>
            </div>
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${
              selectedPoint.category === "Recycling Center" 
                ? "bg-green-500/20 text-green-600" 
                : selectedPoint.category === "Shopping Mall" 
                ? "bg-cyan-500/20 text-cyan-600" 
                : "bg-amber-500/20 text-amber-600"
            }`}>
              {selectedPoint.category}
            </span>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="w-4 h-4" />
              <a href={`tel:${selectedPoint.phone}`} className="text-primary hover:underline">
                {selectedPoint.phone}
              </a>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{selectedPoint.hours}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Navigation className="w-4 h-4" />
              <span>{selectedPoint.distance} away</span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">Accepts:</p>
            <div className="flex flex-wrap gap-2">
              {selectedPoint.types.map((type) => (
                <span 
                  key={type}
                  className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full border border-primary/20"
                >
                  {type}
                </span>
              ))}
            </div>
          </div>

          <button 
            className="w-full mt-4 py-2 px-4 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-sm font-medium"
            onClick={() => {
              const url = `https://www.google.com/maps/search/${selectedPoint.name}+Dubai`;
              window.open(url, "_blank");
            }}
          >
            Get Directions
          </button>
        </div>
      )}

      {/* Legend */}
      <div className="glass p-4 rounded-lg">
        <h4 className="text-sm font-semibold mb-3">Location Types</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-4 h-4 rounded-full bg-cyan-500" />
            <span className="text-muted-foreground">Shopping Mall</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-4 h-4 rounded-full bg-green-500" />
            <span className="text-muted-foreground">Recycling Center</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-4 h-4 rounded-full bg-amber-500" />
            <span className="text-muted-foreground">Collection Point</span>
          </div>
        </div>
      </div>
    </div>
  );
};
