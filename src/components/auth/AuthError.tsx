import { AlertCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AuthErrorProps {
  message: string;
  onDismiss?: () => void;
  type?: "error" | "warning" | "info";
}

export const AuthError = ({
  message,
  onDismiss,
  type = "error",
}: AuthErrorProps) => {
  const bgColor = {
    error: "bg-destructive/10",
    warning: "bg-yellow-500/10",
    info: "bg-blue-500/10",
  };

  const borderColor = {
    error: "border-destructive/20",
    warning: "border-yellow-500/20",
    info: "border-blue-500/20",
  };

  const textColor = {
    error: "text-destructive",
    warning: "text-yellow-600",
    info: "text-blue-600",
  };

  const iconColor = {
    error: "text-destructive",
    warning: "text-yellow-600",
    info: "text-blue-600",
  };

  return (
    <div
      className={`flex items-start gap-3 p-4 rounded-lg border ${bgColor[type]} ${borderColor[type]} animate-fade-in`}
    >
      <AlertCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${iconColor[type]}`} />
      <div className="flex-1">
        <p className={`text-sm font-medium ${textColor[type]}`}>{message}</p>
      </div>
      {onDismiss && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onDismiss}
          className="h-6 w-6 p-0"
        >
          <X className="w-4 h-4" />
        </Button>
      )}
    </div>
  );
};
