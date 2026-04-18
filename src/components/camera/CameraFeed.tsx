import { useState, useEffect, useRef } from "react";
import { Camera, AlertCircle } from "lucide-react";

interface CameraFeedProps {
  isActive: boolean;
  onError?: (error: string) => void;
}

export const CameraFeed = ({ isActive, onError }: CameraFeedProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameraAvailable, setCameraAvailable] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    if (!isActive) {
      // Stop camera when not active
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
      return;
    }

    const initCamera = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Request camera access
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            facingMode: "environment", // Use rear camera if available
          },
          audio: false,
        });

        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setCameraAvailable(true);
        }
      } catch (err: any) {
        const errorMessage = err.name === "NotAllowedError"
          ? "Camera access denied. Please enable camera permissions."
          : err.name === "NotFoundError"
          ? "No camera device found."
          : "Unable to access camera. Please check your device.";

        setError(errorMessage);
        setCameraAvailable(false);
        onError?.(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    initCamera();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    };
  }, [isActive, onError]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-card z-10">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">Initializing camera...</p>
          </div>
        </div>
      )}

      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-destructive/10 z-10">
          <div className="text-center p-4">
            <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-3" />
            <p className="text-sm text-destructive font-medium">Camera Error</p>
            <p className="text-xs text-muted-foreground mt-2">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs hover:bg-primary/90 transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {!error && (
        <>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
          {/* Camera indicator */}
          <div className="absolute top-3 right-3 flex items-center gap-2 bg-black/50 px-3 py-1.5 rounded-full">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <p className="text-xs text-white font-medium">LIVE</p>
          </div>
        </>
      )}

      {/* Fallback when camera is not available */}
      {!cameraAvailable && !error && !isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-card">
          <div className="text-center">
            <Camera className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
            <p className="text-muted-foreground text-sm">Camera not available</p>
          </div>
        </div>
      )}
    </div>
  );
};
