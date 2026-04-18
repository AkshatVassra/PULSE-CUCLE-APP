import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { getTranslation } from "@/lib/i18n";
import { Shield, Fingerprint, ChevronRight, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface SocialLoginProps {
  isLoading?: boolean;
}

// Simple icons for Google and Apple (can be replaced with actual images)
const GoogleIcon = () => (
  <svg
    className="w-5 h-5"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

const AppleIcon = () => (
  <svg
    className="w-5 h-5"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M17.05 13.5c-.91 0-1.82.55-2.25 1.51.85.63 1.96 1.01 3.12 1.01.12 0 .23-.01.35-.02-.13-1.1-.77-2.1-1.82-2.5zM6.88 12.62c.33-1.02 1.25-1.62 2.25-1.62s1.92.6 2.25 1.62H6.88zm7.5-3.02c0-1.25-1.01-2.26-2.26-2.26s-2.26 1.01-2.26 2.26 1.01 2.26 2.26 2.26 2.26-1.01 2.26-2.26z" />
  </svg>
);

export const SocialLogin = ({ isLoading = false }: SocialLoginProps) => {
  const navigate = useNavigate();
  const {
    language,
    isLoading: authLoading,
    loginWithUAEPass,
    loginWithGoogle,
    loginWithApple,
    loginWithBiometric,
  } = useAuth();
  const t = (path: string) => getTranslation(language, path);

  const loading = isLoading || authLoading;

  const handleUAEPass = async () => {
    try {
      await loginWithUAEPass();
      toast.success(t("login.success.loginSuccess"));
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error.message || t("login.errors.loginFailed"));
    }
  };

  const handleGoogle = async () => {
    try {
      await loginWithGoogle();
      toast.success(t("login.success.loginSuccess"));
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error.message || t("login.errors.loginFailed"));
    }
  };

  const handleApple = async () => {
    try {
      await loginWithApple();
      toast.success(t("login.success.loginSuccess"));
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error.message || t("login.errors.loginFailed"));
    }
  };

  const handleBiometric = async () => {
    try {
      await loginWithBiometric();
      toast.success(t("login.success.loginSuccess"));
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error.message || t("login.errors.loginFailed"));
    }
  };

  return (
    <div className="w-full space-y-3">
      {/* Divider */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-border" />
        <span className="text-sm text-muted-foreground">{t("login.orContinueWith")}</span>
        <div className="flex-1 h-px bg-border" />
      </div>

      {/* Social Buttons Grid */}
      <div className="grid grid-cols-2 gap-3">
        {/* UAE Pass */}
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={handleUAEPass}
          disabled={loading}
          className="h-11 rounded-lg group flex flex-col items-center gap-1"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <Shield className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-medium">{t("login.uaePass")}</span>
            </>
          )}
        </Button>

        {/* Biometric */}
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={handleBiometric}
          disabled={loading}
          className="h-11 rounded-lg group flex flex-col items-center gap-1"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <Fingerprint className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-medium">{t("login.biometric")}</span>
            </>
          )}
        </Button>
      </div>

      {/* Google & Apple Buttons */}
      <div className="grid grid-cols-2 gap-3">
        {/* Google */}
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={handleGoogle}
          disabled={loading}
          className="h-11 rounded-lg group"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <GoogleIcon />
              <span className="hidden sm:inline ml-2">{t("login.google")}</span>
            </>
          )}
        </Button>

        {/* Apple */}
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={handleApple}
          disabled={loading}
          className="h-11 rounded-lg group"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <AppleIcon />
              <span className="hidden sm:inline ml-2">{t("login.apple")}</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
};
