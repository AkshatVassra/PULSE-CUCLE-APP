import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/AuthContext";
import { getTranslation } from "@/lib/i18n";
import { ArrowLeft, Mail, Loader2, CheckCircle } from "lucide-react";
import { toast } from "sonner";

interface PasswordResetProps {
  onBack: () => void;
}

export const PasswordReset = ({ onBack }: PasswordResetProps) => {
  const { language } = useAuth();
  const t = (path: string) => getTranslation(language, path);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      toast.error(t("login.errors.invalidEmail"));
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSuccess(true);
      toast.success(t("login.success.passwordReset"));
    } catch (error: any) {
      toast.error(error.message || "Failed to send reset link");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="space-y-6 animate-fade-in">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t("login.backToLogin")}
        </button>

        <div className="text-center space-y-4 py-8">
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-primary" />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-2">{t("login.checkEmail")}</h2>
            <p className="text-sm text-muted-foreground">
              {language === "ar"
                ? `تم إرسال رابط إعادة تعيين كلمة المرور إلى ${email}`
                : `We've sent a password reset link to ${email}`}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        {t("login.backToLogin")}
      </button>

      <div className="space-y-2 text-center mb-6">
        <h2 className="text-2xl font-semibold">{t("login.resetPassword")}</h2>
        <p className="text-sm text-muted-foreground">
          {language === "ar"
            ? "أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة تعيين كلمة المرور"
            : "Enter your email and we'll send you a password reset link"}
        </p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium flex items-center gap-2">
          <Mail className="w-4 h-4" />
          {t("login.email")}
        </label>
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("login.emailPlaceholder")}
          className="h-11"
          disabled={isSubmitting}
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-11 rounded-lg"
        size="lg"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            {language === "ar" ? "جاري الإرسال..." : "Sending..."}
          </>
        ) : (
          language === "ar"
            ? "إرسال رابط إعادة التعيين"
            : "Send Reset Link"
        )}
      </Button>
    </form>
  );
};
