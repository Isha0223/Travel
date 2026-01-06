import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

export default function LanguageList({ onClose }) {
  const { languages, setLanguage } = useContext(LanguageContext);

  return (
    <>
      {languages.map(l => (
        <button
          key={l.code}
          className="setting-item"
          onClick={() => {
            setLanguage(l);
            onClose();
          }}
        >
          🌐 {l.label}
        </button>
      ))}
    </>
  );
}
