export const translations = {
  en: {
    // Login Page
    login: {
      title: "Sign In",
      subtitle: "Welcome back to Pulse Cycle",
      email: "Email Address",
      emailPlaceholder: "you@example.com",
      password: "Password",
      passwordPlaceholder: "Enter your password",
      rememberMe: "Remember me",
      signIn: "Sign In",
      forgotPassword: "Forgot password?",
      dontHaveAccount: "Don't have an account?",
      signUp: "Sign up",
      orContinueWith: "Or continue with",
      uaePass: "UAE Pass",
      google: "Google",
      apple: "Apple",
      biometric: "Biometric",
      acceptTerms: "I accept the",
      terms: "Terms & Conditions",
      and: "and",
      privacy: "Privacy Policy",
      signInSubtitle: "UAE's Smart E-Waste Recovery Platform",
      noAccount: "Need an account?",
      resetPassword: "Reset your password",
      checkEmail: "Check your email",
      backToLogin: "Back to login",
      errors: {
        invalidEmail: "Please enter a valid email address",
        passwordRequired: "Password is required",
        passwordMin: "Password must be at least 6 characters",
        termsRequired: "You must accept the terms and privacy policy",
        loginFailed: "Login failed. Please try again.",
        biometricUnavailable: "Biometric authentication is not available",
      },
      success: {
        loginSuccess: "Successfully logged in!",
        passwordReset: "Password reset link sent to your email",
      },
    },
    // Dashboard & General
    dashboard: {
      welcome: "Welcome",
      logout: "Logout",
      settings: "Settings",
      profile: "Profile",
      language: "Language",
    },
  },
  ar: {
    // Login Page
    login: {
      title: "تسجيل الدخول",
      subtitle: "مرحبا بك في بالس سايكل",
      email: "عنوان البريد الإلكتروني",
      emailPlaceholder: "أنت@مثال.com",
      password: "كلمة المرور",
      passwordPlaceholder: "أدخل كلمة المرور الخاصة بك",
      rememberMe: "تذكرني",
      signIn: "تسجيل الدخول",
      forgotPassword: "هل نسيت كلمة المرور؟",
      dontHaveAccount: "ليس لديك حساب؟",
      signUp: "إنشاء حساب",
      orContinueWith: "أو المتابعة مع",
      uaePass: "بوابة الإمارات الرقمية",
      google: "جوجل",
      apple: "أبل",
      biometric: "بيومتري",
      acceptTerms: "أوافق على",
      terms: "الشروط والأحكام",
      and: "و",
      privacy: "سياسة الخصوصية",
      signInSubtitle: "منصة الإمارات الذكية لاستعادة النفايات الإلكترونية",
      noAccount: "هل تحتاج إلى حساب؟",
      resetPassword: "إعادة تعيين كلمة المرور الخاصة بك",
      checkEmail: "تحقق من بريدك الإلكتروني",
      backToLogin: "العودة إلى تسجيل الدخول",
      errors: {
        invalidEmail: "يرجى إدخال عنوان بريد إلكتروني صحيح",
        passwordRequired: "كلمة المرور مطلوبة",
        passwordMin: "يجب أن تكون كلمة المرور 6 أحرف على الأقل",
        termsRequired: "يجب عليك قبول الشروط والخصوصية",
        loginFailed: "فشل تسجيل الدخول. يرجى المحاولة مرة أخرى.",
        biometricUnavailable: "المصادقة البيومترية غير متاحة",
      },
      success: {
        loginSuccess: "تم تسجيل الدخول بنجاح!",
        passwordReset: "تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني",
      },
    },
    // Dashboard & General
    dashboard: {
      welcome: "أهلا وسهلا",
      logout: "تسجيل الخروج",
      settings: "الإعدادات",
      profile: "الملف الشخصي",
      language: "اللغة",
    },
  },
};

export const getTranslation = (
  lang: "en" | "ar",
  path: string,
  defaultValue?: string
): string => {
  const keys = path.split(".");
  let value: any = translations[lang];

  for (const key of keys) {
    value = value?.[key];
  }

  return value || defaultValue || path;
};
