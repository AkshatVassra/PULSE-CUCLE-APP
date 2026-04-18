import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { PasswordInput } from "./PasswordInput";
import { useAuth } from "@/context/AuthContext";
import { getTranslation } from "@/lib/i18n";
import { validateLoginForm } from "@/lib/validation";
import { Mail, Lock, ChevronRight, AlertCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface LoginFormProps {
  onSocialLogin?: (method: string) => void;
}

export const LoginForm = ({ onSocialLogin }: LoginFormProps) => {
  const navigate = useNavigate();
  const { language, login, isLoading } = useAuth();
  const t = (path: string) => getTranslation(language, path);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const validation = validateLoginForm(email, password, acceptTerms);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    try {
      await login(email, password, rememberMe);
      toast.success(t("login.success.loginSuccess"));
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error.message || t("login.errors.loginFailed"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = () => {
    toast.info("Password reset link sent to your email");
    // Navigate to password reset page when implemented
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4">
      {/* Email Input */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground flex items-center gap-2">
          <Mail className="w-4 h-4" />
          {t("login.email")}
        </label>
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("login.emailPlaceholder")}
          className={`h-11 ${errors.email ? "border-destructive" : ""}`}
          disabled={isSubmitting || isLoading}
        />
        {errors.email && (
          <p className="text-sm text-destructive flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            {errors.email}
          </p>
        )}
      </div>

      {/* Password Input */}
      <div>
        <PasswordInput
          value={password}
          onChange={setPassword}
          label={t("login.password")}
          placeholder={t("login.passwordPlaceholder")}
          error={errors.password}
        />
      </div>

      {/* Remember Me & Forgot Password */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Checkbox
            id="remember"
            checked={rememberMe}
            onCheckedChange={(checked) => setRememberMe(checked as boolean)}
            disabled={isSubmitting || isLoading}
          />
          <label
            htmlFor="remember"
            className="text-sm text-foreground cursor-pointer hover:text-primary transition-colors"
          >
            {t("login.rememberMe")}
          </label>
        </div>
        <button
          type="button"
          onClick={handleForgotPassword}
          className="text-sm text-primary hover:text-primary/80 transition-colors"
        >
          {t("login.forgotPassword")}
        </button>
      </div>

      {/* Terms & Privacy */}
      <div className="space-y-2">
        <div className="flex items-start gap-2">
          <Checkbox
            id="terms"
            checked={acceptTerms}
            onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
            disabled={isSubmitting || isLoading}
            className="mt-1"
          />
          <label htmlFor="terms" className="text-sm text-foreground cursor-pointer">
            {t("login.acceptTerms")}{" "}
            <button type="button" className="text-primary hover:underline">
              {t("login.terms")}
            </button>{" "}
            {t("login.and")}{" "}
            <button type="button" className="text-primary hover:underline">
              {t("login.privacy")}
            </button>
          </label>
        </div>
        {errors.acceptTerms && (
          <p className="text-sm text-destructive flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            {errors.acceptTerms}
          </p>
        )}
      </div>

      {/* Sign In Button */}
      <Button
        type="submit"
        disabled={isSubmitting || isLoading}
        className="w-full h-11 text-base rounded-lg group relative overflow-hidden"
        size="lg"
      >
        {isSubmitting || isLoading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            {language === "ar" ? "جاري..." : "Signing in..."}
          </>
        ) : (
          <>
            {t("login.signIn")}
            <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </>
        )}
      </Button>
    </form>
  );
};
