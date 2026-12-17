import { Languages, Menu } from "lucide-react";

export default function Header({ t, language, onLanguageChange, onHome, onTools }) {
  return (
    <header className="header">
      <a href="#home" className="logo" onClick={onHome}>toolsy<span>.</span></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        <button onClick={onHome}>{t.nav.home}</button>
        <button onClick={onTools}>{t.nav.tools}</button>
      </nav>
      <button className="language-button" onClick={onLanguageChange} aria-label={t.nav.language}>
        <Languages size={17} />
        {language === "en" ? "Հայերեն" : "English"}
      </button>
    </header>
  );
}