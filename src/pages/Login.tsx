import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { LoginForm } from "@/components/auth/LoginForm";
import { SocialLogin } from "@/components/auth/SocialLogin";
import { LanguageSwitcher } from "@/components/auth/LanguageSwitcher";
import { getTranslation } from "@/lib/i18n";
import { Shield } from "lucide-react";

const Login = () => {
  const { language } = useAuth();
  const t = (path: string) => getTranslation(language, path);
  const [showForm, setShowForm] = useState(false);

  return (
    <div
      className={`min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden transition-all duration-300 ${
        language === "ar" ? "rtl" : "ltr"
      }`}
    >
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-secondary/5 blur-[100px]" />

      {/* Language Switcher - Top Right */}
      <div className="absolute top-6 right-6 animate-fade-in">
        <LanguageSwitcher />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 max-w-sm w-full">
        {/* Logo & Header */}
        <div className="flex flex-col items-center gap-4 animate-fade-in">
          <img 
            src="/pulse-cycle-logo.png" 
            alt="Pulse Cycle Logo" 
            className="w-32 h-auto animate-float"
          />
          <div className="text-center">
            <p className="text-muted-foreground mt-2 text-sm">
              {t("login.signInSubtitle")}
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div
          className={`w-full space-y-6 animate-fade-in transition-all duration-300 ${
            showForm ? "opacity-100" : "opacity-100"
          }`}
        >
          {/* Email/Password Form - Hidden by default */}
          {showForm && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="text-xl font-semibold text-center">
                {t("login.title")}
              </h2>
              <LoginForm />
              <button
                onClick={() => setShowForm(false)}
                className="w-full text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {language === "ar" ? "← العودة إلى الخيارات" : "← Back to options"}
              </button>
            </div>
          )}

          {/* Social Login - Show by default */}
          {!showForm && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="text-xl font-semibold text-center">
                {t("login.title")}
              </h2>
              <SocialLogin />

              {/* Email/Password Toggle */}
              <button
                onClick={() => setShowForm(true)}
                className="w-full py-3 px-4 rounded-lg border border-border hover:bg-muted transition-colors text-sm font-medium"
              >
                {language === "ar"
                  ? "تسجيل الدخول عبر البريد الإلكتروني"
                  : "Sign in with Email"}
              </button>
            </div>
          )}
        </div>

        {/* Trust badges */}
        <div className="flex items-center gap-4 text-muted-foreground text-xs animate-fade-in animation-delay-100">
          <div className="flex items-center gap-1">
            <Shield className="w-3 h-3 text-secondary" />
            <span>{language === "ar" ? "معتمد من NIST" : "NIST Certified"}</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-muted-foreground/30" />
          <div className="flex items-center gap-1">
            <Shield className="w-3 h-3 text-primary" />
            <span>{language === "ar" ? "متوافق مع الإمارات" : "UAE Compliant"}</span>
          </div>
        </div>

        {/* Help Link */}
        <div className="text-center text-sm text-muted-foreground animate-fade-in animation-delay-200">
          <p>
            {t("login.dontHaveAccount")}{" "}
            <button 
              onClick={() => alert(language === "ar" ? "صفحة التسجيل قريباً!" : "Sign up page coming soon!")}
              className="text-primary hover:underline transition-colors"
            >
              {t("login.signUp")}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
