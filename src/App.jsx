
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate
} from "react-router-dom";

import { translations } from "./data/translations";
import { useLanguage } from "./hooks/useLanguage";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ToolPage from "./pages/ToolPage";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";

import AnalyticsTracker from "./components/AnalyticsTracker";

function AppContent() {
  const { language, changeLanguage } = useLanguage();
  const t = translations[language];
  const navigate = useNavigate();

  const goToTools = () => {
    if (window.location.pathname !== "/") {
      navigate("/");

      setTimeout(() => {
        document.getElementById("tools")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.getElementById("tools")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="app">
      <AnalyticsTracker />
      <Header
        t={t}
        language={language}
        onLanguageChange={() =>
          changeLanguage(language === "en" ? "hy" : "en")
        }
        onHome={() => navigate("/")}
        onTools={goToTools}
      />

      <main>
        <Routes>
          <Route path="/" element={<Home t={t} />} />

          <Route
            path="/privacy-policy"
            element={<PrivacyPolicy />}
          />

          <Route
            path="/terms"
            element={<Terms />}
          />

          <Route
            path="/:slug"
            element={<ToolPage t={t} />}
          />
        </Routes>
      </main>

      <Footer t={t} language={language} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
