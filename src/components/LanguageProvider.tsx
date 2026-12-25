import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type AppLang = "en" | "ta";

const STORAGE_KEY = "dk_site_lang";

interface LanguageContextValue {
  lang: AppLang;
  setLang: (next: AppLang) => void;
  toggleLang: () => void;
  t: (en: string, ta?: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
  t: (en) => en,
});

function readInitialLang(): AppLang {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "ta" ? "ta" : "en";
  } catch {
    return "en";
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<AppLang>(readInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors (private browsing)
    }
  }, [lang]);

  const setLang = useCallback((next: AppLang) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === "en" ? "ta" : "en"));
  }, []);

  const t = useCallback(
    (en: string, ta?: string) => {
      if (lang === "ta" && ta && ta.trim().length > 0) {
        return ta;
      }
      return en;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export const CATEGORY_LABELS_TA: Record<string, string> = {
  All: "அனைத்தும்",
  "Senior Leaders": "தலைவர்களுடன்",
  Rallies: "பேரணிகள்",
  Protests: "ஆர்ப்பாட்டங்கள்",
  Campaigns: "பிரச்சாரங்கள்",
  "Community Work": "மக்கள் சேவை",
  Media: "ஊடகம்",
  Events: "நிகழ்ச்சிகள்",
};

export const PRESS_TYPE_LABELS_TA: Record<string, string> = {
  All: "அனைத்தும்",
  News: "செய்தி",
  Interview: "நேர்காணல்",
  Speech: "உரை",
  "Press Release": "பத்திரிகை அறிக்கை",
};

export const STATUS_LABELS_TA: Record<string, string> = {
  Ongoing: "நடைபெறுகிறது",
  Completed: "நிறைவடைந்தது",
  Planned: "திட்டமிடப்பட்டது",
  upcoming: "வரவிருப்பவை",
  completed: "நிறைவடைந்தவை",
};
