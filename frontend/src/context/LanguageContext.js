import React, { createContext, useState } from "react";

export const LanguageContext = createContext();

export const languages = [
  { code: "en-IN", label: "English / India" },
  { code: "en-US", label: "English / US" },
  { code: "fr-FR", label: "French" },
  { code: "de-DE", label: "German" },
  { code: "ja-JP", label: "Japanese" },
  { code: "zh-CN", label: "Chinese" },
  { code: "ko-KR", label: "Korean" },
  { code: "es-ES", label: "Spanish" },
  { code: "pt-BR", label: "Portuguese" }
];

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(languages[0]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, languages }}>
      {children}
    </LanguageContext.Provider>
  );
};
