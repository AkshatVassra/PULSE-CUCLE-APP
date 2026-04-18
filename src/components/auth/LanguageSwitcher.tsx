import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

export const LanguageSwitcher = () => {
  const { language, setLanguage } = useAuth();

  return (
    <div className="flex items-center gap-2 bg-muted/50 rounded-full p-1">
      <Button
        variant={language === "en" ? "default" : "ghost"}
        size="sm"
        onClick={() => setLanguage("en")}
        className="rounded-full h-8 px-3 text-xs font-medium"
      >
        <Globe className="w-3 h-3 mr-1" />
        English
      </Button>
      <Button
        variant={language === "ar" ? "default" : "ghost"}
        size="sm"
        onClick={() => setLanguage("ar")}
        className="rounded-full h-8 px-3 text-xs font-medium"
      >
        العربية
      </Button>
    </div>
  );
};
